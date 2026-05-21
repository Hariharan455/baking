from flask import Blueprint, request, jsonify
from app.controllers.order_controller import OrderController
from app.middleware.auth_middleware import jwt_required

orders_bp = Blueprint('orders', __name__)

@orders_bp.route('/', methods=['POST'])
@jwt_required
def create_order():
    """Create a new order from cart"""
    return OrderController.create_order(request)

@orders_bp.route('/', methods=['GET'])
@jwt_required
def get_orders():
    """Get user's order history"""
    return OrderController.get_orders(request)

@orders_bp.route('/<int:order_id>', methods=['GET'])
@jwt_required
def get_order(order_id):
    """Get specific order details"""
    return OrderController.get_order(order_id, request)