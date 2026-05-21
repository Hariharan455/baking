from flask import jsonify, request
from app.models.order import Order, OrderItem
from app.models.cart import CartItem
from app.models.product import Product
from app.extensions import db
from app.middleware.auth_middleware import get_current_user
import uuid

class OrderController:
    
    @staticmethod
    def create_order(request):
        try:
            current_user = get_current_user()
            data = request.get_json()
            
            if not data.get('shipping_address'):
                return jsonify({'success': False, 'message': 'Shipping address required'}), 400
            
            if not current_user.cart or not current_user.cart.items:
                return jsonify({'success': False, 'message': 'Cart is empty'}), 400
            
            # Check stock availability
            for cart_item in current_user.cart.items:
                if cart_item.product.stock_quantity < cart_item.quantity:
                    return jsonify({
                        'success': False, 
                        'message': f'Insufficient stock for {cart_item.product.name}'
                    }), 400
            
            # Generate order number
            order_number = f"ORD-{uuid.uuid4().hex[:8].upper()}"
            
            # Create order
            order = Order(
                order_number=order_number,
                user_id=current_user.id,
                total_amount=current_user.cart.get_total(),
                shipping_address=data['shipping_address'],
                payment_method=data.get('payment_method', 'credit_card')
            )
            db.session.add(order)
            db.session.flush()
            
            # Create order items and reduce stock
            for cart_item in current_user.cart.items:
                order_item = OrderItem(
                    order_id=order.id,
                    product_id=cart_item.product_id,
                    quantity=cart_item.quantity,
                    price_at_time=cart_item.product.price
                )
                db.session.add(order_item)
                
                # Reduce stock
                cart_item.product.stock_quantity -= cart_item.quantity
            
            # Clear cart
            CartItem.query.filter_by(cart_id=current_user.cart.id).delete()
            
            db.session.commit()
            
            return jsonify({
                'success': True,
                'message': 'Order created successfully',
                'data': order.to_dict()
            }), 201
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'success': False, 'message': str(e)}), 500
    
    @staticmethod
    def get_orders(request):
        try:
            current_user = get_current_user()
            page = request.args.get('page', 1, type=int)
            per_page = request.args.get('per_page', 10, type=int)
            
            pagination = Order.query.filter_by(user_id=current_user.id)\
                .order_by(Order.created_at.desc())\
                .paginate(page=page, per_page=per_page, error_out=False)
            
            return jsonify({
                'success': True,
                'message': 'Orders fetched successfully',
                'data': {
                    'orders': [order.to_dict() for order in pagination.items],
                    'total': pagination.total,
                    'page': page,
                    'per_page': per_page,
                    'total_pages': pagination.pages
                }
            }), 200
            
        except Exception as e:
            return jsonify({'success': False, 'message': str(e)}), 500
    
    @staticmethod
    def get_order(order_id, request):
        try:
            current_user = get_current_user()
            
            order = Order.query.get(order_id)
            if not order or order.user_id != current_user.id:
                return jsonify({'success': False, 'message': 'Order not found'}), 404
            
            return jsonify({
                'success': True,
                'message': 'Order fetched successfully',
                'data': order.to_dict()
            }), 200
            
        except Exception as e:
            return jsonify({'success': False, 'message': str(e)}), 500