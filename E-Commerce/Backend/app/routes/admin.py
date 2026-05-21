from flask import Blueprint, request, jsonify
from app.controllers.admin_controller import AdminController
from app.middleware.admin_middleware import admin_required

admin_bp = Blueprint('admin', __name__)

@admin_bp.route('/products', methods=['POST'])
@admin_required
def create_product():
    """Create a new product"""
    return AdminController.create_product(request)

@admin_bp.route('/products/<int:product_id>', methods=['PUT'])
@admin_required
def update_product(product_id):
    """Update existing product"""
    return AdminController.update_product(product_id, request)

@admin_bp.route('/products/<int:product_id>', methods=['DELETE'])
@admin_required
def delete_product(product_id):
    """Delete product"""
    return AdminController.delete_product(product_id, request)

@admin_bp.route('/categories', methods=['POST'])
@admin_required
def create_category():
    """Create a new category"""
    return AdminController.create_category(request)

@admin_bp.route('/orders', methods=['GET'])
@admin_required
def get_all_orders():
    """Get all orders for admin"""
    return AdminController.get_all_orders(request)

@admin_bp.route('/orders/<int:order_id>/status', methods=['PUT'])
@admin_required
def update_order_status(order_id):
    """Update order status"""
    return AdminController.update_order_status(order_id, request)

@admin_bp.route('/users', methods=['GET'])
@admin_required
def get_all_users():
    """Get all users"""
    return AdminController.get_all_users(request)