from app import db
from datetime import datetime 

class Product(db.Model):
    __tablename__ = 'product'
    id = db.Column(db.Integer, primary_key=True)
    product_name = db.Column(db.String(100), nullable=False)
    sku = db.Column(db.String(50), unique=True, nullable=False)
    compare_price = db.Column(db.Float)
    original_price = db.Column(db.Float)
    category = db.Column(db.String(50))
    description = db.Column(db.Text)
    washing_instruction = db.Column(db.Text)
    return_requirement = db.Column(db.Text)
    image = db.Column(db.String(200))
    quantity = db.Column(db.Integer, default=0)
    stockhistory = db.relationship('StockHistory', backref='product', lazy='dynamic', order_by="StockHistory.date.desc()")
    
class Navbar(db.Model):
    __tablename__='navbar'
    id=db.Column(db.Integer,primary_key=True)
    title=db.Column(db.String,nullable=False)
    link=db.Column(db.String,nullable=False)
    
    
class Banner(db.Model):
    __tablename__='banner'
    id=db.Column(db.Integer, primary_key=True)
    title=db.Column(db.String,nullable=False)
    desc=db.Column(db.String,nullable=False)
    image=db.Column(db.String,nullable=False)

class Swiper(db.Model):
    __tablename__='swiper'
    id=db.Column(db.Integer, primary_key=True)
    image=db.Column(db.String,nullable=False)


    
class Order(db.Model):
    __tablename__ = 'orders'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.uid'))
    total_amount = db.Column(db.Float)
    status = db.Column(db.String(50), default='Pending')
    date = db.Column(db.DateTime, default=datetime.utcnow)

    items = db.relationship('OrderItem', backref='order', cascade="all, delete-orphan")

class OrderItem(db.Model):
    __tablename__ = 'order_items'
    id = db.Column(db.Integer, primary_key=True)
    order_id = db.Column(db.Integer, db.ForeignKey('orders.id'))
    product_id = db.Column(db.Integer, db.ForeignKey('product.id'))
    quantity = db.Column(db.Integer)
    price = db.Column(db.Float)

    product = db.relationship('Product')


class Review(db.Model):
    __tablename__='review'
    id = db.Column(db.Integer, primary_key=True)
    user = db.Column(db.String(100))
    product_id = db.Column(db.Integer, db.ForeignKey('product.id'))
    product = db.relationship('Product')
    rating = db.Column(db.Integer)
    review = db.Column(db.Text)
    date = db.Column(db.Date)

class StockHistory(db.Model):
    __tablename__='stockhistory'
    id = db.Column(db.Integer, primary_key=True)
    product_id = db.Column(db.Integer, db.ForeignKey('product.id'))
    change_type = db.Column(db.String(50))  # 'restock' or 'out of stock'
    quantity_changed = db.Column(db.Integer)
    date= db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class CartItem(db.Model):
    __tablename__ = 'cart_item'
    id = db.Column(db.Integer, primary_key=True)

    user_id = db.Column(db.Integer, db.ForeignKey('users.uid'), nullable=False)  # fixed here
    product_id = db.Column(db.Integer, db.ForeignKey('product.id'), nullable=False)
    quantity = db.Column(db.Integer, default=1)

    user = db.relationship('User', back_populates='cart_items')
    product = db.relationship('Product')

