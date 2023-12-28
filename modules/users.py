from flask import Blueprint, render_template, session, request, redirect, url_for, flash
from markupsafe import Markup, escape
import psycopg2
import psycopg2.extras
import functools
import json
import datetime
import hashlib
import secrets
from werkzeug.utils import secure_filename
from PIL import Image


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
    password_1 = request.form["password_1"]
    password_2 = request.form["password_2"]
    if password_1==password_2:
        salt = secrets.token_bytes(16)
        hash = hashlib.pbkdf2_hmac("sha256", password_1.encode("ASCII"), salt, 500000)
        with conn:
            with conn.cursor() as curs:
                values = (username, email, str(salt), str(hash))
                curs.execute(
                    "INSERT INTO users (username, email, salt, hash) VALUES (%s,%s,%s,%s);",
                    values,
                )
        conn.close()
        return "User created"
    else:
        return "Not good not good"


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
                "UPDATE users SET email = %s WHERE user_id = %s;",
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
                "UPDATE users SET username = %s WHERE user_id = %s;",
                values,
            )
    conn.close()
    return "Username modified"


@bp.patch("/passwords")
@login_required
def modify_password():
    pass

pfp_colors = [
    "4cc9f0",
    "4895ef",
    "4361ee",
    "3f37c9",
    "3a0ca3",
    "480ca8",
    "560bad",
    "7209b7",
    "b5179e",
    "f72585",
    "bbd0ff",
    "b8c0ff",
    "e7c6ff",
    "e7c6ff",
    "ffd6ff",
    "9381ff",
]

@bp.patch("/profile-pictures")
@login_required
def modify_pfp():
    if request.form["custom"] == "true":
        file_raw = request.files["profile_picture"]
        path = f"data/pictures/{secure_filename(file_raw.filename)}"
        if file_raw != "":
            file = Image.open(file_raw)
            out = file.resize((128,128))
            out.save(path, optimize=True, quality=85)
        conn = psycopg2.connect(DSN)
        user_id = session["user_id"]
        with conn:
            with conn.cursor() as curs:
                values = (path, user_id)
                curs.execute(
                    "UPDATE users SET pfp_path = %s WHERE user_id = %s;",
                    values,
                )
        conn.close()
        return "changed"

    elif request.form["custom"] == "false":
        if request.form["color"] in pfp_colors:
            path = f"data/pictures/{request.form['color']}"
            conn = psycopg2.connect(DSN)
            user_id = session["user_id"]
            with conn:
                with conn.cursor() as curs:
                    values = (path, user_id)
                    curs.execute(
                        "UPDATE users SET pfp_path = %s WHERE user_id = %s;",
                        values,
                    )
            conn.close()
        return "changed"
    
    return "fail"    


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
