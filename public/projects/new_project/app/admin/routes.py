import os,datetime
import time
from datetime import datetime
import re

from flask import Flask, render_template, request, redirect, url_for, flash,Blueprint,Response,jsonify
from flask_login import login_required,login_user,logout_user,current_user
from werkzeug.utils import secure_filename
import csv
from io import StringIO
from app import db,bcrypt
from .models import Product,Navbar,Banner,Swiper,StockHistory,Order
product_bp=Blueprint('product',__name__,template_folder='templates',static_folder='static',static_url_path='/')



BASE_DIR = os.path.abspath(os.path.dirname(__file__))  # Points to the app/ directory
STATIC_DIR = os.path.join(BASE_DIR, '..', 'static')    # Points to the static/ folder
upload_folder = os.path.join(STATIC_DIR, 'upload_folder')
upload_banner = os.path.join(STATIC_DIR, 'upload_banner')
upload_swiper = os.path.join(STATIC_DIR, 'upload_swiper')
os.makedirs(upload_folder, exist_ok=True)
os.makedirs(upload_banner, exist_ok=True)
os.makedirs(upload_swiper, exist_ok=True)


# upload_folder = os.path.join('static', 'upload')
# os.makedirs(upload_folder, exist_ok=True)

@product_bp.route('/admin', methods=['GET', 'POST'])
@login_required
def add():
    if request.method == 'GET':
        return render_template('create_product.html')

    # POST logic
    product_name = request.form.get('product_name')
    sku = request.form.get('sku')
    compare_price = request.form.get('compare_price')
    original_price = request.form.get('original_price')
    category = request.form.get('category')
    quantity = request.form['quantity'] 
    description = request.form.get('description')
    washing_instruction = request.form.get('washing_instruction')
    return_requirement = request.form.get('return_requirement')

    # Image upload
    image = request.files.get('image')
    
    if image:
        filename = secure_filename(image.filename)
        image.save(os.path.join(upload_folder, filename))
        

    # Save product
    product = Product(
        product_name=product_name,
        sku=sku,
        compare_price=compare_price,
        original_price=original_price,
        category=category,
        description=description,
        washing_instruction=washing_instruction,
        return_requirement=return_requirement,
        quantity=quantity, 
        image=filename
    )

    db.session.add(product)
    db.session.commit()

    return redirect(url_for('product.detail'))  # Show detail page after add

@product_bp.route('/detail')
@login_required
def detail():
    products = Product.query.all()
    order=Order.query.all()
    order_count=Order.query.count()
    out_of_stock = Product.query.filter_by(quantity=0).count()
    count=Product.query.count()

    return render_template('product_overview.html', products=products,order=order_count,total=count,out_of_stock=out_of_stock)

@product_bp.route('/delete/<int:id>')
@login_required
def delete(id):
    delproduct = Product.query.get(id)
    if delproduct:
        db.session.delete(delproduct)
        db.session.commit()
        flash('Product deleted successfully!', 'success')
    else:
        flash('Product not found.', 'danger')

    # Redirect to product overview page after deletion
    return redirect(url_for('product.detail'))

@product_bp.route('edit/<int:id>',methods=['GET','POST'])
@login_required
def edit(id):
    editproduct=Product.query.get(id)
    if request.method=='GET':
        return render_template('edit.html',editproduct=editproduct)
    elif request.method=='POST':
        editproduct.product_name=request.form.get('product_name')
        editproduct.sku=request.form.get('sku')
        editproduct.compare_price=request.form.get('compare_price')
        editproduct.original_price=request.form.get('original_price')
        editproduct.category=request.form.get('category')
        db.session.commit()
        return redirect(url_for('product.detail'))
    
@product_bp.route('/update_menu')
@login_required
def update_menu():
    return render_template('update_menu.html')


def get_all_menu_data():
    navbars = Navbar.query.all()
    banners = Banner.query.all()
    swipers = Swiper.query.all()
    return navbars, banners, swipers

@product_bp.route('/add_navbar', methods=['GET', 'POST'])
@login_required
def add_navbar():
    if request.method == 'POST':
        action = request.form.get('action')
        if action == 'add':
            title = request.form.get('title')
            link = request.form.get('link')
            navbar = Navbar(title=title, link=link)
            db.session.add(navbar)
            db.session.commit()
            flash('Navbar added successfully!', 'success')
        return redirect(url_for('product.add_navbar'))

    # GET request - show form and existing navbars
    navbars, banners, swipers = get_all_menu_data()
    return render_template('update_menu.html', navbars=navbars, banners=banners, swipers=swipers)


@product_bp.route('/delete_navbar/<int:id>', methods=['POST'])
@login_required
def delete_navbar(id):
    navbar = Navbar.query.get_or_404(id)
    db.session.delete(navbar)
    db.session.commit()
    flash('Navbar deleted successfully!', 'success')
    return redirect(url_for('product.add_navbar'))


    
@product_bp.route('/add_banner', methods=['GET', 'POST'])
@login_required
def add_banner():
    if request.method == 'POST':
        action = request.form.get('action')
        
        if action == 'upload':
            title = request.form.get('title')
            desc = request.form.get('desc')
            image = request.files.get('image')
            if image:
                filename = secure_filename(image.filename)
                image.save(os.path.join(upload_banner, filename))
                banner = Banner(title=title, desc=desc, image=filename)
                db.session.add(banner)
                db.session.commit()
                flash('Banner uploaded successfully!', 'success')

        return redirect(url_for('product.add_banner'))
    
    # Get all banners to show in the list
    navbars, banners, swipers = get_all_menu_data()
    return render_template('update_menu.html', navbars=navbars, banners=banners, swipers=swipers)

@product_bp.route('/delete_banner/<int:id>', methods=['POST'])
@login_required
def delete_banner(id):
    banner = Banner.query.get_or_404(id)
    try:
        # Optional: Delete the image file from server
        image_path = os.path.join(upload_banner, banner.image)
        if os.path.exists(image_path):
            os.remove(image_path)
        
        db.session.delete(banner)
        db.session.commit()
        flash('Banner deleted successfully.', 'success')
    except Exception as e:
        flash('Error deleting banner.', 'danger')

    return redirect(url_for('product.add_banner'))

        
@product_bp.route('/add_swiper', methods=['GET', 'POST'])
@login_required
def add_swiper():
    if request.method == 'POST':
        action = request.form.get('action')

        if action == 'add':
            image = request.files.get('image')
            if image:
                filename = secure_filename(image.filename)
                image.save(os.path.join(upload_swiper, filename))
                swiper = Swiper(image=filename)
                db.session.add(swiper)
                db.session.commit()

        elif action == 'delete':
            delete_id = request.form.get('delete_id')
            swiper_to_delete = Swiper.query.get(delete_id)
            if swiper_to_delete:
                image_path = os.path.join(upload_swiper, swiper_to_delete.image)
                if os.path.exists(image_path):
                    os.remove(image_path)
                db.session.delete(swiper_to_delete)
                db.session.commit()

        return redirect(url_for('product.add_swiper'))

    navbars, banners, swipers = get_all_menu_data()
    return render_template('update_menu.html', navbars=navbars, banners=banners, swipers=swipers)



@product_bp.route('/download-products')
@login_required
def download_products():
    # Create in-memory file
    csv_file = StringIO()
    csv_writer = csv.writer(csv_file)

    # Write header
    csv_writer.writerow(['ID', 'Product Name', 'SKU', 'Compare Price', 'Original Price', 'Category'])

    # Get products and write rows
    for product in Product.query.all():
        csv_writer.writerow([
            product.id,
            product.product_name,
            product.sku,
            product.compare_price,
            product.original_price,
            product.category
        ])

    # Go to the start of the file
    csv_file.seek(0)

    # Send file as download
    return Response(
        csv_file,
        mimetype='text/csv',
        headers={"Content-Disposition": "attachment;filename=products.csv"}
    )

@product_bp.route('/download_stock')
@login_required
def  download_stock():
    # Create in-memory file
    csv_file = StringIO()
    csv_writer = csv.writer(csv_file)

    # Write header
    csv_writer.writerow(['ID', 'Product Name', 'SKU', 'Stock_Quantity'])

    # Get products and write rows
    for product in Product.query.all():
        csv_writer.writerow([
            product.id,
            product.product_name,
            product.sku,
            product.quantity,
            
        ])

    # Go to the start of the file
    csv_file.seek(0)

    # Send file as download
    return Response(
        csv_file,
        mimetype='text/csv',
        headers={"Content-Disposition": "attachment;filename=Download_stock.csv"}
    )


@product_bp.route('/order')
@login_required
def order():
    orders = Order.query.order_by(Order.date.desc()).all()
    return render_template('order.html', orders=orders)

@product_bp.route('/order/delete/<int:order_id>', methods=['POST'])
@login_required
def delete_order(order_id):
    order = Order.query.get_or_404(order_id)
    db.session.delete(order)
    db.session.commit()
    flash('Order deleted.', 'success')
    return redirect(url_for('product.order'))

@product_bp.route('/order/status/<int:order_id>', methods=['POST'])
@login_required
def update_status(order_id):
    order = Order.query.get_or_404(order_id)
    new_status = request.form.get('status')
    if new_status in ['Pending', 'Shipped', 'Delivered']:
        order.status = new_status
        db.session.commit()
        flash('Order status updated.', 'success')
    else:
        flash('Invalid status.', 'danger')
    return redirect(url_for('product.order'))


@product_bp.route('/review')
@login_required
def review():
    reviews = [
        {
            'user': 'John Smith',
            'product': 'Leather Jacket',
            'rating': 4,
            'review': 'Great fit and quality.',
            'date': '2025-05-27'
        },
        {
            'user': 'Sara Khan',
            'product': 'Cotton Hoodie',
            'rating': 5,
            'review': 'Very comfortable and stylish.',
            'date': '2025-05-26'
        },
        {
            'user': 'Ali Raza',
            'product': 'Denim Jeans',
            'rating': 3,
            'review': 'Good but tight at the waist.',
            'date': '2025-05-25'
        },
    ]
    return render_template('review.html', reviews=reviews)

@product_bp.route('/stock_management')
@login_required
def stock_management():
    products = Product.query.all()
    return render_template('stock_management.html', stock_data=products)


@product_bp.route('/update_stock/<int:id>', methods=['POST'])
@login_required
def update_stock(id):
    product = Product.query.get_or_404(id)
    try:
        quantity_changed = int(request.form.get('quantity_changed', 0))
        date_str = request.form.get('date')

        # Fallback to current date if empty
        date_obj = datetime.strptime(date_str, "%Y-%m-%d") if date_str else datetime.now()

        product.quantity = quantity_changed
        db.session.commit()

        # Log stock change
        # change_type = 'restock' if quantity_changed > 0 else 'out of stock'
        history = StockHistory(
            product_id=product.id,
            # change_type=change_type,
            quantity_changed=quantity_changed,
            date=date_obj
        )
        db.session.add(history)
        db.session.commit()

        flash('Stock updated successfully.', 'success')
    except Exception as e:
        print("Error:", e)  # For debugging
        flash('Error updating stock.', 'danger')

    return redirect(url_for('product.stock_management'))


