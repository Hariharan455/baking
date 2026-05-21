from flask import Blueprint, request, jsonify
from app.controllers.payment_controller import PaymentController
from app.middleware.auth_middleware import jwt_required

payment_bp = Blueprint('payment', __name__)

@payment_bp.route('/process/<int:order_id>', methods=['POST'])
@jwt_required
def process_payment(order_id):
    """Process payment for an order"""
    return PaymentController.process_payment(order_id, request)

@payment_bp.route('/status/<int:order_id>', methods=['GET'])
@jwt_required
def get_payment_status(order_id):
    """Get payment status for an order"""
    return PaymentController.get_payment_status(order_id, request)