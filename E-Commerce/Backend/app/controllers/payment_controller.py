from flask import jsonify, request
from app.models.order import Order
from app.extensions import db
from app.middleware.auth_middleware import get_current_user
import uuid

class PaymentController:
    
    @staticmethod
    def process_payment(order_id, request):
        try:
            current_user = get_current_user()
            data = request.get_json()
            
            order = Order.query.get(order_id)
            if not order or order.user_id != current_user.id:
                return jsonify({'success': False, 'message': 'Order not found'}), 404
            
            if order.payment_status == 'completed':
                return jsonify({'success': False, 'message': 'Payment already completed'}), 400
            
            # Simulate payment processing
            payment_successful = True  # In real scenario, integrate with Stripe/PayPal
            
            if payment_successful:
                order.payment_status = 'completed'
                order.status = 'paid'
                db.session.commit()
                
                return jsonify({
                    'success': True,
                    'message': 'Payment processed successfully',
                    'data': {
                        'order_id': order.id,
                        'order_number': order.order_number,
                        'payment_status': order.payment_status,
                        'transaction_id': f"TXN-{uuid.uuid4().hex[:12].upper()}"
                    }
                }), 200
            else:
                return jsonify({
                    'success': False,
                    'message': 'Payment processing failed'
                }), 400
                
        except Exception as e:
            db.session.rollback()
            return jsonify({'success': False, 'message': str(e)}), 500
    
    @staticmethod
    def get_payment_status(order_id, request):
        try:
            current_user = get_current_user()
            
            order = Order.query.get(order_id)
            if not order or order.user_id != current_user.id:
                return jsonify({'success': False, 'message': 'Order not found'}), 404
            
            return jsonify({
                'success': True,
                'message': 'Payment status fetched',
                'data': {
                    'order_id': order.id,
                    'order_number': order.order_number,
                    'payment_status': order.payment_status,
                    'order_status': order.status,
                    'total_amount': order.total_amount
                }
            }), 200
            
        except Exception as e:
            return jsonify({'success': False, 'message': str(e)}), 500