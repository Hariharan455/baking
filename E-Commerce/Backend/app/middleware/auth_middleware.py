from flask import jsonify
from flask_jwt_extended import verify_jwt_in_request, get_jwt_identity
from functools import wraps
from app.models.user import User

def jwt_required(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        try:
            verify_jwt_in_request()
            return fn(*args, **kwargs)
        except Exception as e:
            return jsonify({'success': False, 'message': 'Invalid or missing token'}), 401
    return wrapper

def get_current_user():
    user_id = get_jwt_identity()
    return User.query.get(user_id)