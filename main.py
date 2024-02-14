from flask import Flask
import routes 
from modules import comments, users, auth
import os

def create_app():
    app = Flask(__name__)
    app.secret_key = "5fa6c1bb-a3ea-457a-bdd1-e89d8b75af19"
    app.config["UPLOAD_FOLDER"] = os.path.join("data", "uploads")
    # app.config["DATABASE_DSN"] = os.environ["DATABASE_URL"]
    app.config["DATABASE_DSN"] = "dbname=epiclegion user=dev password=101ca88b"
    app.register_blueprint(routes.bp)
    app.register_blueprint(comments.bp)
    app.register_blueprint(users.bp)
    app.register_blueprint(auth.bp)
    return app
