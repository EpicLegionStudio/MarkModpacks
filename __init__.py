from flask import Flask, render_template, session
from markupsafe import Markup, escape
import csv_manager
import time

app = Flask(__name__)
app.secret_key = 'any random string'

data = csv_manager.Selector()

@app.route("/")
def home_page():
    session["userid"] = None
    session["username"] = None
    return render_template("dummy.html", session=session)

# API for interacting with CSV files
# SECTION 1: MESSAGES
# SECTION 2: USERS
# SECTION 3: LIKES
# SECTION 4: FETCH DATA (read)

# API SECTION 1: MESSAGES
@app.route("/api/create_message/<UserId>/<Message>/<ParentId>")
def create_message(UserId,Message,ParentId):
    UserId,Message,ParentId = [escape(i) for i in [UserId,Message,ParentId]]
    return csv_manager.create_message(UserId,Message,ParentId)

@app.route("/api/modify_message/<UserId>/<MessageID>/<Message>")
def modify_message(UserId,MessageID,Message):
    UserId,MessageID,Message = [escape(i) for i in [UserId,MessageID,Message]]
    return csv_manager.modify_message(UserId,MessageID,Message)

@app.route("/api/delete_message/<UserId>/<MessageID>")
def delete_message(UserId,MessageID):
    UserId,MessageID = [escape(i) for i in [UserId,MessageID]]
    return csv_manager.delete_message(UserId,MessageID)

# API SECTION 2: USERS
@app.route("/api/create_user/<UserName>/<Email>/<Password>")
def create_user(UserName,Email,Password):
    UserName,Email,Password = [escape(i) for i in [UserName,Email,Password]]
    return csv_manager.create_user(UserName,Email,Password)

@app.route("/api/delete_message/<UserId>/<UserName>")
def modify_username(UserId,UserName):
    UserId,UserName = [escape(i) for i in [UserId,UserName]]
    return csv_manager.modify_username(UserId,UserName)

# API SECTION 3: LIKES
@app.route("/api/delete_message/<UserId>/<MessageId>/<Effect>")
def create_like(UserId,MessageId,Effect):
    UserId,MessageId,Effect = [escape(i) for i in [UserId,MessageId,Effect]]
    return csv_manager.create_like(UserId,MessageId,Effect)

@app.route("/api/delete_message/<UserId>/<MessageId>")
def delete_like(UserId,MessageId):
    UserId,MessageId = [escape(i) for i in [UserId,MessageId]]
    return csv_manager.delete_like(UserId,MessageId)

# API SECTION 4: FETCH DATA 
@app.route("/api/messages")
def fetch_messages():
    return data.fetch_messages()

@app.route("/api/likes/<MessageId>")
def fetch_likes(MessageId):
    return data.fetch_likes(escape(MessageId))

@app.route("/api/username/<UserId>")
def fetch_username(UserId):
    return data.fetch_username(escape(UserId))

app.run(debug=True)



