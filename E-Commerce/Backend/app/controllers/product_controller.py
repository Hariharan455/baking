from flask import jsonify, request
from app.models.product import Product
from app.models.category import Category
from app.extensions import db
from app.config import Config
from sqlalchemy import or_

class ProductController:
    
    @staticmethod
    def get_products(request):
        try:
            page = request.args.get('page', 1, type=int)
            per_page = request.args.get('per_page', Config.ITEMS_PER_PAGE, type=int)
            sort_by = request.args.get('sort_by', 'created_at')
            sort_order = request.args.get('sort_order', 'desc')
            
            query = Product.query.filter_by(is_active=True)
            
            # Apply sorting
            if sort_order == 'desc':
                query = query.order_by(getattr(Product, sort_by).desc())
            else:
                query = query.order_by(getattr(Product, sort_by).asc())
            
            # Paginate
            pagination = query.paginate(page=page, per_page=per_page, error_out=False)
            
            return jsonify({
                'success': True,
                'message': 'Products fetched successfully',
                'data': {
                    'products': [product.to_dict() for product in pagination.items],
                    'total': pagination.total,
                    'page': page,
                    'per_page': per_page,
                    'total_pages': pagination.pages
                }
            }), 200
            
        except Exception as e:
            return jsonify({'success': False, 'message': str(e)}), 500
    
    @staticmethod
    def get_product(product_id):
        try:
            product = Product.query.get(product_id)
            if not product or not product.is_active:
                return jsonify({'success': False, 'message': 'Product not found'}), 404
            
            return jsonify({
                'success': True,
                'message': 'Product fetched successfully',
                'data': product.to_dict()
            }), 200
            
        except Exception as e:
            return jsonify({'success': False, 'message': str(e)}), 500
    
    @staticmethod
    def search_products(request):
        try:
            query = request.args.get('q', '')
            if not query:
                return jsonify({'success': False, 'message': 'Search query required'}), 400
            
            products = Product.query.filter(
                or_(
                    Product.name.ilike(f'%{query}%'),
                    Product.description.ilike(f'%{query}%')
                ),
                Product.is_active == True
            ).limit(50).all()
            
            return jsonify({
                'success': True,
                'message': 'Search completed',
                'data': [product.to_dict() for product in products]
            }), 200
            
        except Exception as e:
            return jsonify({'success': False, 'message': str(e)}), 500
    
    @staticmethod
    def get_categories():
        try:
            categories = Category.query.all()
            return jsonify({
                'success': True,
                'message': 'Categories fetched successfully',
                'data': [category.to_dict() for category in categories]
            }), 200
            
        except Exception as e:
            return jsonify({'success': False, 'message': str(e)}), 500
    
    @staticmethod
    def get_products_by_category(category_id, request):
        try:
            page = request.args.get('page', 1, type=int)
            per_page = request.args.get('per_page', Config.ITEMS_PER_PAGE, type=int)
            
            category = Category.query.get(category_id)
            if not category:
                return jsonify({'success': False, 'message': 'Category not found'}), 404
            
            pagination = Product.query.filter_by(category_id=category_id, is_active=True)\
                .paginate(page=page, per_page=per_page, error_out=False)
            
            return jsonify({
                'success': True,
                'message': f'Products in {category.name} fetched successfully',
                'data': {
                    'category': category.to_dict(),
                    'products': [product.to_dict() for product in pagination.items],
                    'total': pagination.total,
                    'page': page,
                    'per_page': per_page,
                    'total_pages': pagination.pages
                }
            }), 200
            
        except Exception as e:
            return jsonify({'success': False, 'message': str(e)}), 500