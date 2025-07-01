from flask import Blueprint, render_template, request,flash,redirect,url_for,jsonify
from app.admin.models import Navbar, Banner, Swiper, Product,Order,CartItem,OrderItem
from app.auth.models import User
from datetime import datetime
from app import db 
from flask import session # your SQLAlchemy db instance
from flask_login import current_user, login_required,logout_user

user_bp = Blueprint('users', __name__, template_folder='templates')

@user_bp.route('/index')
def index():
    navbars = Navbar.query.all()
    return render_template('base1.html', navbars=navbars)

@user_bp.route('/home')
def home():
    navbars = Navbar.query.all()
    banners = Banner.query.all()
    swipers = Swiper.query.all()
    products = Product.query.all()
    
    if current_user.is_authenticated:
        cart_count = CartItem.query.filter_by(user_id=current_user.uid).count()
    else:
        cart_count = 0  # or None, if you prefer
    
    return render_template('home.html', navbars=navbars, banners=banners, swipers=swipers, products=products, cart_count=cart_count)


@user_bp.route('/search')
def search():
    query = request.args.get('query', '').strip()
    navbars = Navbar.query.all()
    banners = Banner.query.all()
    swipers = Swiper.query.all()

    if query:
        products = Product.query.filter(Product.product_name.ilike(f'%{query}%')).all()
    else:
        products = []

    return render_template('home.html', navbars=navbars, banners=banners, swipers=swipers, products=products, search_query=query)

@user_bp.route('/product/<int:product_id>')
def product_detail(product_id):
    product = Product.query.get_or_404(product_id)
    navbars = Navbar.query.all()
    banners = Banner.query.all()
    swipers = Swiper.query.all()
    return render_template('product_detail.html', product=product, navbars=navbars, banners=banners, swipers=swipers)

@user_bp.route('/add-to-cart/<int:product_id>', methods=['GET', 'POST'])
@login_required
def add_to_cart(product_id):
    product = Product.query.get_or_404(product_id)

    # Check if item already in cart
    existing_item = CartItem.query.filter_by(user_id=current_user.uid, product_id=product_id).first()
    if existing_item:
        flash("Item already in cart", "warning")
        return redirect(url_for('users.home'))

    try:
        cart_item = CartItem(user_id=current_user.uid, product_id=product_id, quantity=1)
        db.session.add(cart_item)
        db.session.commit()
        flash("Item added to cart", "success")
    except Exception as e:
        db.session.rollback()
        flash("Could not add cart: " + str(e), "danger")

    return redirect(url_for('users.home'))



@user_bp.route('/cart')
@login_required
def cart():
    navbars = Navbar.query.all()
    cart_items = CartItem.query.filter_by(user_id=current_user.uid).all()
    
    for item in cart_items:
        print(f"Product: {item.product.product_name}, Quantity: {item.quantity}")

    total = sum(item.product.original_price * item.quantity for item in cart_items)
    print("Current User ID:", current_user.uid)

    return render_template('cart.html', cart_items=cart_items, total=total, navbars=navbars)



@user_bp.route('/delete_item/<int:item_id>', methods=['POST'])
@login_required
def delete_item(item_id):
    item = CartItem.query.get_or_404(item_id)
    db.session.delete(item)
    db.session.commit()

    cart_items = CartItem.query.filter_by(user_id=current_user.uid).all()
    total = sum(item.quantity * item.product.original_price for item in cart_items)

    return render_template('cart.html')




@user_bp.route('/update_cart', methods=['POST'])
@login_required
def update_cart():
    if 'delete_id' in request.form:
        cart_id = request.form['delete_id']
        cart_item = CartItem.query.get_or_404(cart_id)
        db.session.delete(cart_item)
        db.session.commit()
        flash('Item removed from cart.', 'success')
    elif request.form.get('action') == 'update':
        # Parse quantities from keys like "quantities[<id>]"
        quantities = {}
        for key, value in request.form.items():
            if key.startswith('quantities[') and key.endswith(']'):
                item_id = key[len('quantities['):-1]  # Extract id between brackets
                quantities[item_id] = value
        
        # Update each cart item quantity
        for item_id, quantity in quantities.items():
            if quantity.isdigit():
                cart_item = CartItem.query.get(item_id)
                if cart_item:
                    cart_item.quantity = int(quantity)
        db.session.commit()
        flash('Cart updated successfully.', 'success')

    return redirect(url_for('users.cart'))


# @user_bp.route('/update_quantity/<int:item_id>', methods=['POST'])
# @login_required
# def update_quantity(item_id):
#     cart_item = CartItem.query.get_or_404(item_id)
#     quantity = request.form.get('quantity', type=int)

#     if quantity and quantity > 0:
#         cart_item.quantity = quantity
#         db.session.commit()

#     cart_items = CartItem.query.filter_by(user_id=current_user.id).all()
#     total = sum(item.product.original_price * item.quantity for item in cart_items)

#     return render_template('partials/cart_table.html', cart_items=cart_items, total=total)





@user_bp.route('/update_total', methods=['POST'])
@login_required
def update_total():
    user_id = current_user.id
    cart_items = CartItem.query.filter_by(user_id=user_id).all()
    total = sum(item.quantity * item.product.original_price for item in cart_items)
    return render_template('partials/cart_total.html', total=total)

@user_bp.route('/user_orders')
@login_required
def user_orders():
    navbars = Navbar.query.all()
    orders = Order.query.filter_by(user_id=current_user.uid).order_by(Order.date.desc()).all()
    return render_template('user_orders.html', orders=orders, navbars=navbars)



@user_bp.route('/place_order', methods=['POST'])
@login_required
def place_order():
    # Get cart items from database
    cart_items = CartItem.query.filter_by(user_id=current_user.uid).all()
    
    if not cart_items:
        flash('Your cart is empty.', 'warning')
        return redirect(url_for('users.cart'))

    total_amount = 0
    order_items = []

    for item in cart_items:
        product = item.product
        if not product:
            continue

        quantity = item.quantity
        price = product.original_price
        total_amount += quantity * price

        order_items.append({
            'product_id': product.id,
            'quantity': quantity,
            'price': price
        })

    # Create Order
    order = Order(user_id=current_user.uid, total_amount=total_amount, status='Pending', date=datetime.utcnow())
    db.session.add(order)
    db.session.flush()  # get order.id

    # Add order items
    for item in order_items:
        order_item = OrderItem(
            order_id=order.id,
            product_id=item['product_id'],
            quantity=item['quantity'],
            price=item['price']
        )
        db.session.add(order_item)

    # Clear cart
    CartItem.query.filter_by(user_id=current_user.uid).delete()
    
    db.session.commit()

    flash('Order placed successfully!', 'success')
    return redirect(url_for('users.user_orders'))


@user_bp.route('/orders')
@login_required
def orders():
    navbars = Navbar.query.all()
    orders = Order.query.filter_by(user_id=current_user.uid).order_by(Order.date.desc()).all()
    return render_template('my_orders.html', orders=orders, navbars=navbars)

