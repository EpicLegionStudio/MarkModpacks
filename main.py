from flask import Flask
import routes 
from modules import comments, users, auth
import os

def create_app():
    app = Flask(__name__)
    app.secret_key = "5fa6c1bb-a3ea-457a-bdd1-e89d8b75af19"
    app.config["UPLOAD_FOLDER"] = os.path.join("data", "uploads")
    # app.config["DATABASE_DSN"] = "dbname=d9fbhauskb63t0 host=ec2-44-214-132-149.compute-1.amazonaws.com port=5432 user=hldgayjvqiexci password=fdd175e65cd4217685bc277c9c6fab90fd09cea27328e5dd4348426ca5413145 sslmode=require"
    app.config["DATABASE_DSN"] = "dbname=epiclegion user=dev password=101ca88b"
    app.config["MAX_CONTENT_PATH"] = 1_000_000
    app.register_blueprint(routes.bp)
    app.register_blueprint(comments.bp)
    app.register_blueprint(users.bp)
    app.register_blueprint(auth.bp)
    return app

create_app().run(debug=True)