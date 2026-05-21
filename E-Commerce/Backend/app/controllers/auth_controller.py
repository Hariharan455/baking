from flask import jsonify, request
from flask_jwt_extended import create_access_token, get_jwt_identity
from app.models.user import User
from app.extensions import db
from app.utils.validators import validate_email_format, validate_password
from app.middleware.auth_middleware import jwt_required, get_current_user

class AuthController:
    
    @staticmethod
    def register(request):
        try:
            data = request.get_json()
            
            # Validation
            if not data.get('email') or not data.get('password'):
                return jsonify({'success': False, 'message': 'Email and password required'}), 400
            
            is_valid, email = validate_email_format(data['email'])
            if not is_valid:
                return jsonify({'success': False, 'message': 'Invalid email format'}), 400
            
            is_valid, password_msg = validate_password(data['password'])
            if not is_valid:
                return jsonify({'success': False, 'message': password_msg}), 400
            
            # Check if user exists
            if User.query.filter_by(email=email).first():
                return jsonify({'success': False, 'message': 'User already exists'}), 409
            
            # Create user
            user = User(
                email=email,
                first_name=data.get('first_name', ''),
                last_name=data.get('last_name', '')
            )
            user.set_password(data['password'])
            
            db.session.add(user)
            db.session.commit()
            
            # Create access token
            access_token = create_access_token(identity=user.id)
            
            return jsonify({
                'success': True,
                'message': 'User registered successfully',
                'data': {
                    'user': user.to_dict(),
                    'access_token': access_token
                }
            }), 201
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'success': False, 'message': str(e)}), 500
    
    @staticmethod
    def login(request):
        try:
            data = request.get_json()
            
            if not data.get('email') or not data.get('password'):
                return jsonify({'success': False, 'message': 'Email and password required'}), 400
            
            user = User.query.filter_by(email=data['email']).first()
            
            if not user or not user.check_password(data['password']):
                return jsonify({'success': False, 'message': 'Invalid credentials'}), 401
            
            if not user.is_active:
                return jsonify({'success': False, 'message': 'Account is deactivated'}), 403
            
            access_token = create_access_token(identity=user.id)
            
            return jsonify({
                'success': True,
                'message': 'Login successful',
                'data': {
                    'user': user.to_dict(),
                    'access_token': access_token
                }
            }), 200
            
        except Exception as e:
            return jsonify({'success': False, 'message': str(e)}), 500
    
    @staticmethod
    @jwt_required
    def get_profile(request):
        try:
            current_user = get_current_user()
            if not current_user:
                return jsonify({'success': False, 'message': 'User not found'}), 404
            
            return jsonify({
                'success': True,
                'message': 'Profile fetched successfully',
                'data': current_user.to_dict()
            }), 200
            
        except Exception as e:
            return jsonify({'success': False, 'message': str(e)}), 500
    
    @staticmethod
    @jwt_required
    def update_profile(request):
        try:
            current_user = get_current_user()
            if not current_user:
                return jsonify({'success': False, 'message': 'User not found'}), 404
            
            data = request.get_json()
            
            if data.get('first_name'):
                current_user.first_name = data['first_name']
            if data.get('last_name'):
                current_user.last_name = data['last_name']
            if data.get('email'):
                is_valid, email = validate_email_format(data['email'])
                if not is_valid:
                    return jsonify({'success': False, 'message': 'Invalid email format'}), 400
                current_user.email = email
            
            db.session.commit()
            
            return jsonify({
                'success': True,
                'message': 'Profile updated successfully',
                'data': current_user.to_dict()
            }), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({'success': False, 'message': str(e)}), 500