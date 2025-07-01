from flask import Flask
from flask_migrate import Migrate
from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt
from flask_login import LoginManager
db=SQLAlchemy()
migrate=Migrate()
bcrypt=Bcrypt()
def create_app():
    app=Flask(__name__)
    app.config['SQLALCHEMY_DATABASE_URI']='sqlite:///./ecoomerce.db'
    app.config['SECRET_KEY']='12fl4uiuu'
    db.init_app(app)
    migrate.init_app(app,db)
    bcrypt.init_app(app)
    login_manager = LoginManager()
    login_manager.init_app(app)
    login_manager.login_view = 'auth.login' 
    from app.auth.models import User
    @login_manager.user_loader
    def data_loader(id):
        return User.query.get(id)
    from app.admin.routes import product_bp
    from app.user.routes import user_bp
    from app.auth.routes import auth_bp
    app.register_blueprint(auth_bp,url_prefix='/')
    app.register_blueprint(product_bp,url_prefix='/')
    app.register_blueprint(user_bp,url_prefix='/')
    
    return app