from flask import Flask
from app.routes import routes


def create_app():
    app = Flask(__name__)
    app.secret_key = "5fa6c1bb-a3ea-457a-bdd1-e89d8b75af19"
    app.register_blueprint(routes.bp)
    return app
