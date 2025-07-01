import re
from flask import Blueprint, request, render_template, jsonify,url_for,redirect,flash
from flask_login import login_user,logout_user,login_required
from app import db, bcrypt
from app.auth.models import User

auth_bp = Blueprint('auth', __name__, template_folder='templates', static_folder='static', static_url_path='/')


@auth_bp.route('/', methods=['GET', 'POST'])
def register():
    if request.method == 'GET':
        return render_template('register.html')

    elif request.method == 'POST':
        data = request.get_json()
        name = data.get('name')
        email = data.get('email')
        password = data.get('password')
        role = data.get('role', 'user')  # default to 'user'

        if role not in ['admin', 'user']:
            return jsonify({'msg': "Invalid role type."}), 400

        if not name or not email or not password:
            return jsonify({'msg': "All fields are required!"}), 400

        name_pattern = r"^[A-Za-z\s]{2,50}$"
        email_pattern = r"^[\w\.-]+@[\w\.-]+\.\w{2,10}$"
        password_pattern = r"^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,32}$"

        if not re.match(name_pattern, name):
            return jsonify({"msg": "Invalid name. Only letters and spaces allowed."}), 400
        if not re.match(email_pattern, email):
            return jsonify({"msg": "Invalid email format."}), 400
        if not re.match(password_pattern, password):
            return jsonify({"msg": "Password must be 8+ chars, include letters and numbers."}), 400

        if User.query.filter_by(email=email).first():
            return jsonify({'msg': "User with this email already exists!"}), 409

        hashed_pwd = bcrypt.generate_password_hash(password).decode('utf-8')
        user = User(name=name, email=email, password=hashed_pwd,role=role)
        db.session.add(user)
        db.session.commit()

        return jsonify({'msg': 'User created'}), 201


@auth_bp.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'GET':
        return render_template('login.html')

    elif request.method == 'POST':
        data = request.get_json()
        email = data.get('email')
        password = data.get('password')

        user = User.query.filter_by(email=email).first()

        if user and bcrypt.check_password_hash(user.password, password):
            login_user(user)
            if user.role == 'admin':
                return jsonify({"msg": "Login successful", "redirect": "/admin"}), 200
            else:
                return jsonify({"msg": "Login successful", "redirect": "/home"}), 200
            
        else:
            return jsonify({"msg": "Invalid email or password."}), 401

@auth_bp.route('/logout')
@login_required
def logout():
    logout_user()  # logs out the current user
    flash('You have been logged out.', 'success')
    return redirect(url_for('users.home'))  # or redirect to login page