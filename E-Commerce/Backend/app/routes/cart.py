from flask import Blueprint, request, jsonify
from app.controllers.cart_controller import CartController
from app.middleware.auth_middleware import jwt_required

cart_bp = Blueprint('cart', __name__)

@cart_bp.route('/', methods=['GET'])
@jwt_required
def get_cart():
    """Get current user's cart"""
    return CartController.get_cart(request)

@cart_bp.route('/add', methods=['POST'])
@jwt_required
def add_to_cart():
    """Add item to cart"""
    return CartController.add_to_cart(request)

@cart_bp.route('/update/<int:item_id>', methods=['PUT'])
@jwt_required
def update_cart_item(item_id):
    """Update cart item quantity"""
    return CartController.update_cart_item(item_id, request)

@cart_bp.route('/remove/<int:item_id>', methods=['DELETE'])
@jwt_required
def remove_from_cart(item_id):
    """Remove item from cart"""
    return CartController.remove_from_cart(item_id, request)

@cart_bp.route('/clear', methods=['DELETE'])
@jwt_required
def clear_cart():
    """Clear entire cart"""
    return CartController.clear_cart(request)