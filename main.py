from flask import Flask
import routes 
from modules import comments, users, auth

#if you use linux/macos you might want to change "/" to "\" for upload folder meow 
def create_app():
    app = Flask(__name__)
    app.secret_key = "5fa6c1bb-a3ea-457a-bdd1-e89d8b75af19"
    app.config["UPLOAD_FOLDER"] = "data\pictures"
    app.config["MAX_CONTENT_PATH"] = 1_000_000
    app.register_blueprint(routes.bp)
    app.register_blueprint(comments.bp)
    app.register_blueprint(users.bp)
    app.register_blueprint(auth.bp)
    return app

# app = create_app()
# app.run(debug=True)
