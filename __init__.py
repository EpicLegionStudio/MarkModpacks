from flask import Flask, render_template, session, request
from markupsafe import Markup, escape
from csv_manager import myUsers, myMessages, mySelector, myLikes
import time

app = Flask(__name__)
app.secret_key = 'any random string'

@app.route("/")
def home_page():
    session["userid"] = None
    session["username"] = None
    return render_template("index.html", session=session)

# API for interacting with CSV files
# SECTION 1: MESSAGES
# SECTION 2: USERS
# SECTION 3: LIKES
# SECTION 4: FETCH DATA (read)

# API SECTION 1: MESSAGES
@app.route("/api/create_message/<UserId>/<Message>", defaults={"ParentId":"None"})
@app.route("/api/create_message/<UserId>/<Message>/<ParentId>")
def create_message(UserId,Message,ParentId):
    UserId,Message,ParentId = [Markup(i) for i in [UserId,Message,ParentId]]
    return myMessages.create_message(UserId,Message,ParentId)

@app.route("/api/modify_message/<UserId>/<MessageID>/<Message>")
def modify_message(UserId,MessageID,Message):
    UserId,MessageID,Message = [Markup(i) for i in [UserId,MessageID,Message]]
    return myMessages.modify_message(UserId,MessageID,Message)

@app.route("/api/delete_message/<UserId>/<MessageID>")
def delete_message(UserId,MessageID):
    UserId,MessageID = [Markup(i) for i in [UserId,MessageID]]
    return myMessages.delete_message(UserId,MessageID)

# API SECTION 2: USERS
@app.route("/api/create_user/<UserName>/<Email>/<Password>")
def create_user(UserName,Email,Password):
    UserName,Email,Password = [Markup(i) for i in [UserName,Email,Password]]
    return myUsers.create_user(UserName,Email,Password)

@app.route("/api/modify_username/<UserId>/<NewUserName>")
def modify_username(UserId,NewUserName):
    UserId,UserName = [Markup(i) for i in [UserId,NewUserName]]
    return myUsers.modify_username(UserId,NewUserName)

# API SECTION 3: LIKES
@app.route("/api/delete_message/<UserId>/<MessageId>/<Effect>")
def create_like(UserId,MessageId,Effect):
    UserId,MessageId,Effect = [Markup(i) for i in [UserId,MessageId,Effect]]
    return myLikes.create_like(UserId,MessageId,Effect)

@app.route("/api/delete_message/<UserId>/<MessageId>")
def delete_like(UserId,MessageId):
    UserId,MessageId = [Markup(i) for i in [UserId,MessageId]]
    return myLikes.delete_like(UserId,MessageId)

# API SECTION 4: FETCH DATA 
@app.route("/api/messages")
def fetch_messages():
    return mySelector.fetch_messages()

# @app.route("/api/likes/<MessageId>")
# def fetch_likes(MessageId):
#     return mySelector.fetch_likes(Markup(MessageId))

# @app.route("/api/username/<UserId>")
# def fetch_username(UserId):
#     return mySelector.fetch_username(Markup(UserId))

app.run(debug=True)



