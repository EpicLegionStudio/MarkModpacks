from flask import Flask
from routes import routes
from modules import comments, likes, users, auth


def create_app():
    app = Flask(__name__)
    app.secret_key = "5fa6c1bb-a3ea-457a-bdd1-e89d8b75af19"
    app.register_blueprint(routes.bp)
    app.register_blueprint(comments.bp)
    app.register_blueprint(likes.bp)
    app.register_blueprint(users.bp)
    app.register_blueprint(auth.bp)
    return app


create_app().run(debug=True)


# @app.route("/auth/login", methods=["GET", "POST"])
# def login():
#     if request.method == "POST":
#         identification = request.form["identification"]
#         password = request.form["password"]
#         state, response = verification(identification, password)
#         if state == True:
#             session["user_id"] = response
#             return redirect(url_for("profile_page"))
#         else:
#             flash(response)
#             return redirect(url_for("auth_page"))

# # API SECTION 4: FETCH DATA


# @app.route("/api/messages/fetch/message/<user_id>")
# def fetch_message_by_id(user_id):
#     return json.dumps(mySelector.fetch_message_by_id(user_id))


# @app.route("/api/messages/fetch/user/<user_id>")
# def fetch_messages_by_user(user_id):
#     return json.dumps(mySelector.fetch_user_messages(user_id))

# @app.route("/api/user/<user_id>")
# def fetch_user(user_id):
#     return json.dumps(mySelector.fetch_user(user_id))


# if __name__ == "__main__":
#     app.run(debug=True)
