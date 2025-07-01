from app import db

from flask_login import UserMixin

class User(db.Model, UserMixin):
    __tablename__ = 'users'
    uid = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.Text, nullable=False)
    email = db.Column(db.Text, nullable=False)
    password = db.Column(db.String, nullable=False)
    role = db.Column(db.String(20), default='user') 
    cart_items = db.relationship('CartItem', back_populates='user', cascade='all, delete-orphan')

    def get_id(self):
        return str(self.uid)
