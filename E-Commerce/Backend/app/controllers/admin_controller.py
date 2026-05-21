from flask import jsonify, request
from app.models.product import Product
from app.models.category import Category
from app.models.order import Order
from app.models.user import User
from app.extensions import db
from app.utils.validators import validate_product_data
from app.config import Config

class AdminController:
    
    @staticmethod
    def create_product(request):
        try:
            data = request.get_json()
            
            is_valid, errors = validate_product_data(data)
            if not is_valid:
                return jsonify({'success': False, 'message': 'Validation failed', 'errors': errors}), 400
            
            product = Product(
                name=data['name'],
                description=data.get('description', ''),
                price=float(data['price']),
                stock_quantity=int(data['stock_quantity']),
                image_url=data.get('image_url'),
                category_id=data.get('category_id')
            )
            
            db.session.add(product)
            db.session.commit()
            
            return jsonify({
                'success': True,
                'message': 'Product created successfully',
                'data': product.to_dict()
            }), 201
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'success': False, 'message': str(e)}), 500
    
    @staticmethod
    def update_product(product_id, request):
        try:
            product = Product.query.get(product_id)
            if not product:
                return jsonify({'success': False, 'message': 'Product not found'}), 404
            
            data = request.get_json()
            
            if data.get('name'):
                product.name = data['name']
            if data.get('description'):
                product.description = data['description']
            if data.get('price'):
                product.price = float(data['price'])
            if data.get('stock_quantity'):
                product.stock_quantity = int(data['stock_quantity'])
            if data.get('image_url'):
                product.image_url = data['image_url']
            if 'is_active' in data:
                product.is_active = data['is_active']
            if data.get('category_id'):
                product.category_id = data['category_id']
            
            db.session.commit()
            
            return jsonify({
                'success': True,
                'message': 'Product updated successfully',
                'data': product.to_dict()
            }), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'success': False, 'message': str(e)}), 500
    
    @staticmethod
    def delete_product(product_id, request):
        try:
            product = Product.query.get(product_id)
            if not product:
                return jsonify({'success': False, 'message': 'Product not found'}), 404
            
            db.session.delete(product)
            db.session.commit()
            
            return jsonify({
                'success': True,
                'message': 'Product deleted successfully'
            }), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'success': False, 'message': str(e)}), 500
    
    @staticmethod
    def create_category(request):
        try:
            data = request.get_json()
            
            if not data.get('name') or not data.get('slug'):
                return jsonify({'success': False, 'message': 'Name and slug required'}), 400
            
            category = Category(
                name=data['name'],
                description=data.get('description', ''),
                slug=data['slug']
            )
            
            db.session.add(category)
            db.session.commit()
            
            return jsonify({
                'success': True,
                'message': 'Category created successfully',
                'data': category.to_dict()
            }), 201
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'success': False, 'message': str(e)}), 500
    
    @staticmethod
    def get_all_orders(request):
        try:
            page = request.args.get('page', 1, type=int)
            per_page = request.args.get('per_page', 20, type=int)
            status = request.args.get('status')
            
            query = Order.query
            if status:
                query = query.filter_by(status=status)
            
            pagination = query.order_by(Order.created_at.desc())\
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
    def update_order_status(order_id, request):
        try:
            order = Order.query.get(order_id)
            if not order:
                return jsonify({'success': False, 'message': 'Order not found'}), 404
            
            data = request.get_json()
            if not data.get('status'):
                return jsonify({'success': False, 'message': 'Status required'}), 400
            
            valid_statuses = ['pending', 'paid', 'shipped', 'delivered', 'cancelled']
            if data['status'] not in valid_statuses:
                return jsonify({'success': False, 'message': 'Invalid status'}), 400
            
            order.status = data['status']
            db.session.commit()
            
            return jsonify({
                'success': True,
                'message': 'Order status updated',
                'data': order.to_dict()
            }), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'success': False, 'message': str(e)}), 500
    
    @staticmethod
    def get_all_users(request):
        try:
            page = request.args.get('page', 1, type=int)
            per_page = request.args.get('per_page', 20, type=int)
            
            pagination = User.query.order_by(User.created_at.desc())\
                .paginate(page=page, per_page=per_page, error_out=False)
            
            return jsonify({
                'success': True,
                'message': 'Users fetched successfully',
                'data': {
                    'users': [user.to_dict() for user in pagination.items],
                    'total': pagination.total,
                    'page': page,
                    'per_page': per_page,
                    'total_pages': pagination.pages
                }
            }), 200
            
        except Exception as e:
            return jsonify({'success': False, 'message': str(e)}), 500