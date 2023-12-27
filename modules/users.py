from flask import Blueprint, render_template, session, request, redirect, url_for
from markupsafe import Markup, escape
import psycopg2
import psycopg2.extras
import functools
import json
import datetime
import hashlib
import secrets

DSN = "dbname=epiclegion user=dev password=101ca88b"
bp = Blueprint("users", __name__, url_prefix="/api/v1/users")

# API - USERS
# | route                            | description             | method | state   |
# |----------------------------------|-------------------------|--------|---------|
# | api/v1/users                     | Create new user         | POST   | working |
# | api/v1/users                     | Delete user             | DELETE | --      |
# | api/v1/users/emails              | Modify user's email     | PATCH  | working |
# | api/v1/users/usernames           | Modify user's username  | PATCH  | working |
# | api/v1/users/profile-pictures    | Modify user's pfp       | PATCH  | --      |
# | api/v1/users/passwords           | Modify users's password | PATCH  | --      |
# | api/v1/users/{user-id}/likes     | Fetch likes of user     | GET    | --      |
# | api/v1/users/{user-id}/comments  | Fetch comments of user  | GET    | --      |

def login_required(view):
    @functools.wraps(view)
    def inner(*args, **kargs):
        if "logged_in" in session:
            return view(*args, **kargs)
        else:
            return redirect(url_for("routes.auth_page"))

    return inner


@bp.post("/")
def create_user():
    conn = psycopg2.connect(DSN)
    username = request.form["username"]
    email = request.form["email"]
    password = request.form["password"].encode("ASCII")
    salt = secrets.token_bytes(16)
    hash = hashlib.pbkdf2_hmac("sha256", password, salt, 500000)
    with conn:
        with conn.cursor() as curs:
            values = (username, email, str(salt), str(hash))
            curs.execute(
                "INSERT INTO users (username, email, salt, hash) VALUES (%s,%s,%s,%s)",
                values,
            )
    conn.close()
    return "User created"


@bp.delete("/")
@login_required
def delete_user():
    pass


@bp.patch("/emails")
@login_required
def modify_email():
    conn = psycopg2.connect(DSN)
    user_id = session["user_id"]
    email = request.form["email"]
    with conn:
        with conn.cursor() as curs:
            values = (email, user_id)
            curs.execute(
                "UPDATE users SET email = %s WHERE user_id = %s",
                values,
            )
    conn.close()
    return "Email modified"


@bp.patch("/usernames")
@login_required
def modify_username():
    conn = psycopg2.connect(DSN)
    user_id = session["user_id"]
    username = request.form["username"]
    with conn:
        with conn.cursor() as curs:
            values = (username, user_id)
            curs.execute(
                "UPDATE users SET username = %s WHERE user_id = %s",
                values,
            )
    conn.close()
    return "Username modified"


@bp.patch("/passwords")
@login_required
def modify_password():
    pass


@bp.patch("/profile-pictures")
@login_required
def modify_pfp():
    pass


@bp.get("/<int:user_id>/comments")
def user_comments(user_id):
    return_val = None
    conn = psycopg2.connect(DSN)
    with conn:
        with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as curs:
            values = user_id
            curs.execute(
                "SELECT * FROM comments WHERE user_id = %s;",
                values,
            )
            return_val = dict(curs.fetchall())
    conn.close()
    return json.dumps(return_val)


@bp.get("/<int:user_id>/comments")
def user_likes(user_id):
    conn = psycopg2.connect(DSN)
    return_val = None
    with conn:
        with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as curs:
            values = user_id
            curs.execute(
                "SELECT * FROM comments WHERE liked_by && ARRAY[%s];",
                values,
            )
            return_val = dict(curs.fetchall())
    conn.close()
    return json.dumps(return_val)
