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
import os 

DSN = "dbname=epiclegion user=dev password=101ca88b"
bp = Blueprint("users", __name__, url_prefix="/api/v1/users")

PFP_COLORS = [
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

# TODO: you can remove all the json.dumps

# API - USERS
# | route                              | description               | method | state   |
# |------------------------------------|---------------------------|--------|---------|
# | api/v1/users                       | Create new user           | POST   | --      |
# | api/v1/users                       | Delete user               | DELETE | --      |
# | api/v1/users/emails                | Modify user's email       | PATCH  | --      |
# | api/v1/users/usernames             | Modify user's username    | PATCH  | --      |
# | api/v1/users/profile-pictures      | Modify user's pfp         | PATCH  | --      |
# | api/v1/users/passwords             | Modify users's password   | PATCH  | --      |
# | api/v1/users/{user-id}/likes       | Fetch likes of user       | GET    | --      |
# | api/v1/users/{user-id}/comments    | Fetch comments of user    | GET    | --      |
# | api/v1/users/links/{user-id}       | Fetch comments of user    | GET    | --      |
# | api/v1/users/biographies/{user-id} | Fetch comments of user    | GET    | --      |
# | api/v1/users/links                 | Modify links of user      | PATCH  | --      |
# | api/v1/users/biographies           | Modify/create bio of user | PUT    | --      |

def login_required(view):

    @functools.wraps(view)
    def inner(*args, **kargs):
        if "logged_in" in session:
            return view(*args, **kargs)
        else:
            return redirect(url_for("routes.auth_page"))

    return inner

def check_password(view):

    @functools.wraps(view)
    def inner(*args, **kargs):
        user_id = session["user_id"]
        password = request.form["password"]
        conn = psycopg2.connect(DSN)
        curs = conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor)
        values = (user_id,)
        curs.execute(
            "SELECT * FROM users WHERE user_id = %s;",
            values,
        )
        user = curs.fetchone()
        print(user_id)
        print(user["salt"])
        salt = eval(user["salt"])
        hash = str(hashlib.pbkdf2_hmac("sha256", password.encode("ASCII"), salt, 500000))
        if hash == user["hash"]:
            curs.close()
            conn.close()
            return view(*args, **kargs)
        else:
            curs.close()
            conn.close()
            return "Wrong password"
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
                    "INSERT INTO users (username, email, salt, hash) VALUES (%s,%s,%s,%s) RETURNING user_id;",
                    values,
                )
                user_id = curs.fetchone()[0]
                curs.execute(
                    "INSERT INTO shared_profiles (user_id) VALUES (%s);",
                    (user_id,),
                )
        conn.close()
        return "User created"
    else:
        return "Not good not good"

# FIXME ?
@bp.delete("/")
@login_required
@check_password
def delete_user():
    conn = psycopg2.connect(DSN)
    user_id = session["user_id"]
    with conn:
        with conn.cursor() as curs:
            values = (user_id,)
            curs.execute(
                "DELETE FROM shared_profiles WHERE user_id=%s;",
                values,
            )
            curs.execute(
                "DELETE FROM users WHERE user_id=%s RETURNING pfp_path;",
                values,
            )
            pfp_path = curs.fetchone()[0]
            print(pfp_path)
            if os.path.exists(pfp_path):
                os.remove(pfp_path)
            session.clear()
    conn.close()
    return "bhah"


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
@check_password
def modify_password():
    user_id = session["user_id"]
    new_password = request.form["new_password"]
    salt = secrets.token_bytes(16)
    hash = hashlib.pbkdf2_hmac("sha256", new_password.encode("ASCII"), salt, 500000)
    conn = psycopg2.connect(DSN)
    with conn:
        with conn.cursor() as curs:
            values = (str(salt), str(hash), user_id)
            curs.execute(
                "UPDATE users SET salt = %s, hash = %s WHERE user_id = %s;",
                values,
            )
    conn.close()
    return "ew"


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
        if request.form["color"] in PFP_COLORS:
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
def fetch_likes(user_id):
    conn = psycopg2.connect(DSN)
    return_val = None
    with conn:
        with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as curs:
            values = (user_id,)
            curs.execute(
                "SELECT * FROM comments WHERE liked_by && ARRAY[%s];",
                values,
            )
            return_val = dict(curs.fetchall())
    conn.close()
    return return_val

# FIXME?
@bp.get("/links/<int:user_id>")
def fetch_links(user_id):
    conn = psycopg2.connect(DSN)
    return_val = None
    with conn:
        with conn.cursor() as curs:
            values = (user_id,)
            curs.execute(
                "SELECT links FROM shared_profiles WHERE user_id=%s;",
                values,
            )
            return_val = curs.fetchone()[0]
    conn.close()
    return return_val

# FIXME?
@bp.patch("/links")
def modify_likes():
    user_id = session["user_id"]
    links = request.form["links"]
    conn = psycopg2.connect(DSN)
    with conn:
        with conn.cursor() as curs:
            for link in links:
                values = (link, user_id, link)
                curs.execute(
                    "UPDATE shared_profiles SET links = links || ARRAY[%s] WHERE user_id = %s AND NOT links && ARRAY[%s];",
                    values,
                )
    conn.close()
    return "modified"


@bp.get("/biographies/<int:user_id>")
def fetch_biopgraphy(user_id):
    conn = psycopg2.connect(DSN)
    return_val = None
    with conn:
        with conn.cursor() as curs:
            values = (user_id,)
            curs.execute(
                "SELECT biography FROM shared_profiles WHERE user_id=%s;",
                values,
            )
            return_val = curs.fetchone()[0]
    conn.close()
    return return_val


@bp.put("/biographies")
def fetch_biopgraphy():
    conn = psycopg2.connect(DSN)
    biography = request.form["biography"]
    user_id = session["user_id"]
    with conn:
        with conn.cursor() as curs:
            values = (biography,user_id)
            curs.execute(
                "UPDATE shared_profiles SET biography=%s WHERE user_id=%s;",
                values,
            )
    conn.close()
    return "modified"
