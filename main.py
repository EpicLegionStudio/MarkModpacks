from flask import Flask
import routes 
from modules import comments, users, auth
import os

app = Flask(__name__)
app.secret_key = "5fa6c1bb-a3ea-457a-bdd1-e89d8b75af19"
app.config["UPLOAD_FOLDER"] = os.path.join("data", "uploads")
app.config["MAX_CONTENT_PATH"] = 1_000_000
app.register_blueprint(routes.bp)
app.register_blueprint(comments.bp)
app.register_blueprint(users.bp)
app.register_blueprint(auth.bp)
   
app.run(debug=True)
