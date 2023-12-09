from flask import Flask, render_template, session, request, redirect, url_for, flash
from markupsafe import Markup, escape
from csv_manager import myUsers, myMessages, mySelector, myLikes, verification
import pprint
import json

app = Flask(__name__)
app.secret_key = "5fa6c1bb-a3ea-457a-bdd1-e89d8b75af19"


@app.route("/")
def index_page():
    session["userid"] = None
    session["username"] = None
    return redirect(url_for("home_page"))


@app.route("/home")
def home_page():
    session["userid"] = None
    session["username"] = None
    return render_template("pages/home.html", session=session)


@app.route("/profile")
def profile_page():
    session["userid"] = None
    session["username"] = None
    return render_template("pages/profile.html", session=session)


@app.route("/auth")
def auth_page():
    session["userid"] = None
    session["username"] = None
    return render_template("auth/auth.html", session=session)


@app.route("/auth/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        session["userid"] = None
        session["username"] = None
        identification = request.form["identification"]
        password = request.form["password"]
        state, response = verification(identification, password)
        if state == True:
            return redirect(url_for("profile_page"))
        else:
            flash(response)
            return redirect(url_for("auth_page"))


# API for interacting with CSV files
# SECTION 1: MESSAGES
# SECTION 2: USERS
# SECTION 3: LIKES
# SECTION 4: FETCH DATA (read)


# API SECTION 1: MESSAGES
@app.route("/api/messages/create/<UserId>/<Message>", defaults={"ParentId": "None"})
@app.route("/api/messages/create/<UserId>/<Message>/<ParentId>")
def create_message(UserId, Message, ParentId):
    UserId, Message, ParentId = [Markup(i) for i in [UserId, Message, ParentId]]
    return myMessages.create_message(UserId, Message, ParentId)


@app.route("/api/messages/modify/<MessageId>/<NewMessage>")
def modify_message(MessageId, NewMessage):
    MessageId, NewMessage = [Markup(i) for i in [MessageId, NewMessage]]
    return myMessages.modify_message(MessageId, NewMessage)


@app.route("/api/messages/delete/<MessageId>")
def delete_message(MessageId):
    return myMessages.delete_message(Markup(MessageId))


# API SECTION 2: USERS
@app.route("/api/users/create/<UserName>/<Email>/<Password>")
def create_user(UserName, Email, Password):
    UserName, Email, Password = [Markup(i) for i in [UserName, Email, Password]]
    return myUsers.create_user(UserName, Email, Password)


@app.route("/api/users/modify/username/<UserId>/<NewUserName>")
def modify_username(UserId, NewUserName):
    UserId, NewUserName = [Markup(i) for i in [UserId, NewUserName]]
    return myUsers.modify_username(UserId, NewUserName)


@app.route("/api/users/modify/email/<UserId>/<NewEmail>")
def modify_email(UserId, NewEmail):
    UserId, NewEmail = [Markup(i) for i in [UserId, NewEmail]]
    return myUsers.modify_email(UserId, NewEmail)


@app.route("/api/users/modify/pfp/<UserId>/<NewPFPId>")
def modify_pfp(UserId, NewPFPId):
    UserId, NewPFPId = [Markup(i) for i in [UserId, NewPFPId]]
    return myUsers.modify_pfp(UserId, NewPFPId)


# API SECTION 3: LIKES
@app.route("/api/likes/create/<UserId>/<MessageId>")
def create_like(UserId, MessageId):
    UserId, MessageId = [Markup(i) for i in [UserId, MessageId]]
    return myLikes.create_like(UserId, MessageId)


@app.route("/api/likes/delete/<UserId>/<MessageId>")
def delete_like(UserId, MessageId):
    UserId, MessageId = [Markup(i) for i in [UserId, MessageId]]
    return myLikes.delete_like(UserId, MessageId)


# API SECTION 4: FETCH DATA
# FIXME possibilities
@app.route("/api/messages/fetch")
def fetch_messages():
    return json.dumps(mySelector.fetch_messages(), indent=2)


@app.route("/api/messages/fetch/message/<user_id>")
def fetch_message_by_id(user_id):
    return json.dumps(mySelector.fetch_message_by_id(user_id))


@app.route("/api/messages/fetch/user/<user_id>")
def fetch_messages_by_user(user_id):
    return json.dumps(mySelector.fetch_user_messages(user_id))


@app.route("/api/likes/<user_id>")
def fetch_user_likes(user_id):
    return json.dumps(mySelector.fetch_user_likes(user_id))


@app.route("/api/user/<user_id>")
def fetch_user(user_id):
    return json.dumps(mySelector.fetch_user(user_id))


if __name__ == "__main__":
    app.run(debug=True)
