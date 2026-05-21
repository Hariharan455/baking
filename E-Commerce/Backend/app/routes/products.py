from flask import Blueprint, request, jsonify
from app.controllers.product_controller import ProductController
from app.middleware.auth_middleware import jwt_required

products_bp = Blueprint('products', __name__)

@products_bp.route('/', methods=['GET'])
def get_products():
    """Get all products with pagination and filters"""
    return ProductController.get_products(request)

@products_bp.route('/<int:product_id>', methods=['GET'])
def get_product(product_id):
    """Get single product by ID"""
    return ProductController.get_product(product_id)

@products_bp.route('/search', methods=['GET'])
def search_products():
    """Search products by name or description"""
    return ProductController.search_products(request)

@products_bp.route('/categories', methods=['GET'])
def get_categories():
    """Get all categories"""
    return ProductController.get_categories()

@products_bp.route('/categories/<int:category_id>/products', methods=['GET'])
def get_products_by_category(category_id):
    """Get products by category"""
    return ProductController.get_products_by_category(category_id, request)