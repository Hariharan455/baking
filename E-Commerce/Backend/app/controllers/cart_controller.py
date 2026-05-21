from flask import jsonify, request
from app.models.cart import Cart, CartItem
from app.models.product import Product
from app.models.user import User
from app.extensions import db
from app.middleware.auth_middleware import get_current_user

class CartController:
    
    @staticmethod
    def get_cart(request):
        try:
            current_user = get_current_user()
            
            if not current_user.cart:
                # Create cart if doesn't exist
                cart = Cart(user_id=current_user.id)
                db.session.add(cart)
                db.session.commit()
                current_user.cart = cart
            
            return jsonify({
                'success': True,
                'message': 'Cart fetched successfully',
                'data': current_user.cart.to_dict()
            }), 200
            
        except Exception as e:
            return jsonify({'success': False, 'message': str(e)}), 500
    
    @staticmethod
    def add_to_cart(request):
        try:
            current_user = get_current_user()
            data = request.get_json()
            
            if not data.get('product_id') or not data.get('quantity'):
                return jsonify({'success': False, 'message': 'Product ID and quantity required'}), 400
            
            product = Product.query.get(data['product_id'])
            if not product or not product.is_active:
                return jsonify({'success': False, 'message': 'Product not found'}), 404
            
            if product.stock_quantity < data['quantity']:
                return jsonify({'success': False, 'message': 'Insufficient stock'}), 400
            
            # Get or create cart
            if not current_user.cart:
                cart = Cart(user_id=current_user.id)
                db.session.add(cart)
                db.session.commit()
                current_user.cart = cart
            
            # Check if item already in cart
            cart_item = CartItem.query.filter_by(
                cart_id=current_user.cart.id,
                product_id=product.id
            ).first()
            
            if cart_item:
                cart_item.quantity += data['quantity']
            else:
                cart_item = CartItem(
                    cart_id=current_user.cart.id,
                    product_id=product.id,
                    quantity=data['quantity']
                )
                db.session.add(cart_item)
            
            db.session.commit()
            
            return jsonify({
                'success': True,
                'message': 'Item added to cart',
                'data': current_user.cart.to_dict()
            }), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'success': False, 'message': str(e)}), 500
    
    @staticmethod
    def update_cart_item(item_id, request):
        try:
            current_user = get_current_user()
            data = request.get_json()
            
            cart_item = CartItem.query.get(item_id)
            if not cart_item or cart_item.cart.user_id != current_user.id:
                return jsonify({'success': False, 'message': 'Cart item not found'}), 404
            
            if data.get('quantity') <= 0:
                db.session.delete(cart_item)
            else:
                if cart_item.product.stock_quantity < data['quantity']:
                    return jsonify({'success': False, 'message': 'Insufficient stock'}), 400
                cart_item.quantity = data['quantity']
            
            db.session.commit()
            
            return jsonify({
                'success': True,
                'message': 'Cart updated successfully',
                'data': current_user.cart.to_dict()
            }), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'success': False, 'message': str(e)}), 500
    
    @staticmethod
    def remove_from_cart(item_id, request):
        try:
            current_user = get_current_user()
            
            cart_item = CartItem.query.get(item_id)
            if not cart_item or cart_item.cart.user_id != current_user.id:
                return jsonify({'success': False, 'message': 'Cart item not found'}), 404
            
            db.session.delete(cart_item)
            db.session.commit()
            
            return jsonify({
                'success': True,
                'message': 'Item removed from cart',
                'data': current_user.cart.to_dict()
            }), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'success': False, 'message': str(e)}), 500
    
    @staticmethod
    def clear_cart(request):
        try:
            current_user = get_current_user()
            
            if current_user.cart:
                CartItem.query.filter_by(cart_id=current_user.cart.id).delete()
                db.session.commit()
            
            return jsonify({
                'success': True,
                'message': 'Cart cleared successfully',
                'data': current_user.cart.to_dict() if current_user.cart else {'items': [], 'total': 0}
            }), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'success': False, 'message': str(e)}), 500