from flask import Flask, render_template, session, request, redirect, url_for
from markupsafe import Markup, escape
from csv_manager import myUsers, myMessages, mySelector, myLikes
import time

app = Flask(__name__)
app.secret_key = "any random string"


@app.route("/")
def index_page():
    session["userid"] = None
    session["username"] = None
    return redirect(url_for("home_page"))


@app.route("/home")
def home_page():
    session["userid"] = None
    session["username"] = None
    return render_template("index.html", session=session)


@app.route("/profile")
def profile_page():
    session["userid"] = None
    session["username"] = None
    return render_template("profile.html", session=session)


# API for interacting with CSV files
# SECTION 1: MESSAGES
# SECTION 2: USERS
# SECTION 3: LIKES
# SECTION 4: FETCH DATA (read)


# API SECTION 1: MESSAGES
@app.route("/api/create_message/<UserId>/<Message>", defaults={"ParentId": "None"})
@app.route("/api/create_message/<UserId>/<Message>/<ParentId>")
def create_message(UserId, Message, ParentId):
    UserId, Message, ParentId = [Markup(i) for i in [UserId, Message, ParentId]]
    return myMessages.create_message(UserId, Message, ParentId)


@app.route("/api/modify_message/<MessageId>/<NewMessage>")
def modify_message(MessageId, NewMessage):
    MessageId, NewMessage = [Markup(i) for i in [MessageId, NewMessage]]
    return myMessages.modify_message(MessageId, NewMessage)


@app.route("/api/delete_message/<MessageId>")
def delete_message(MessageId):
    return myMessages.delete_message(Markup(MessageId))


# API SECTION 2: USERS
@app.route("/api/create_user/<UserName>/<Email>/<Password>")
def create_user(UserName, Email, Password):
    UserName, Email, Password = [Markup(i) for i in [UserName, Email, Password]]
    return myUsers.create_user(UserName, Email, Password)


@app.route("/api/modify_username/<UserId>/<NewUserName>")
def modify_username(UserId, NewUserName):
    UserId, NewUserName = [Markup(i) for i in [UserId, NewUserName]]
    return myUsers.modify_username(UserId, NewUserName)


@app.route("/api/modify_email/<UserId>/<NewEmail>")
def modify_email(UserId, NewEmail):
    UserId, NewEmail = [Markup(i) for i in [UserId, NewEmail]]
    return myUsers.modify_email(UserId, NewEmail)


@app.route("/api/modify_pfp/<UserId>/<NewPFPId>")
def modify_pfp(UserId, NewPFPId):
    UserId, NewPFPId = [Markup(i) for i in [UserId, NewPFPId]]
    return myUsers.modify_pfp(UserId, NewPFPId)


# API SECTION 3: LIKES
@app.route("/api/create_like/<UserId>/<MessageId>")
def create_like(UserId, MessageId):
    UserId, MessageId = [Markup(i) for i in [UserId, MessageId]]
    return myLikes.create_like(UserId, MessageId)


@app.route("/api/delete_like/<UserId>/<MessageId>")
def delete_like(UserId, MessageId):
    UserId, MessageId = [Markup(i) for i in [UserId, MessageId]]
    return myLikes.delete_like(UserId, MessageId)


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
