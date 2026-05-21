import re
from email_validator import validate_email, EmailNotValidError

def validate_email_format(email):
    try:
        validation = validate_email(email)
        return True, validation.email
    except EmailNotValidError:
        return False, None

def validate_password(password):
    if len(password) < 6:
        return False, "Password must be at least 6 characters"
    return True, None

def validate_product_data(data):
    errors = []
    if not data.get('name'):
        errors.append("Product name is required")
    if not data.get('price') or float(data.get('price')) <= 0:
        errors.append("Valid price is required")
    if not data.get('stock_quantity') or int(data.get('stock_quantity')) < 0:
        errors.append("Valid stock quantity is required")
    return len(errors) == 0, errors