from flask import Blueprint, request, jsonify
from app.controllers.auth_controller import AuthController

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    """Register a new user"""
    return AuthController.register(request)

@auth_bp.route('/login', methods=['POST'])
def login():
    """Login user"""
    return AuthController.login(request)

@auth_bp.route('/profile', methods=['GET'])
def get_profile():
    """Get user profile (protected)"""
    return AuthController.get_profile(request)

@auth_bp.route('/profile', methods=['PUT'])
def update_profile():
    """Update user profile (protected)"""
    return AuthController.update_profile(request)