from flask import (
    Blueprint,
    render_template,
    session,
    request,
    redirect,
    url_for,
    flash,
    send_from_directory,
    current_app,
)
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
from uuid import UUID, uuid4
import re

DSN = "dbname=epiclegion user=dev password=101ca88b"
bp = Blueprint("users", __name__, url_prefix="/api/v1/users")

PFP_CONVERSION = {
    "98B2D1": UUID("ab2853b8-9d6f-4d2d-9992-b66da84bf056"),
    "C74375": UUID("ac82ef83-21f0-40f8-be43-ef863ac3f3c9"),
    "BF1932": UUID("07709d2f-a50e-40bc-841e-936d536de672"),
    "7BC4C4": UUID("5e3a20b2-1cc7-40fb-baa7-364fcf63d215"),
    "E2583E": UUID("fc19f3b8-8ce2-4ec7-857d-4e38cc246dfb"),
    "53B0AE": UUID("cd622b30-cb7a-43f1-831e-699b8d802225"),
    "DECDBE": UUID("55d9e9a7-d31e-46a3-8e3e-4faa0272336b"),
    "9B1B30": UUID("c8bfc914-5ddf-44e1-94c3-0320fd61ee55"),
    "5A5B9F": UUID("4153df65-e438-4e76-ad98-372df6fd2ce9"),
    "F0C05A": UUID("c25863a5-5483-4ab2-b288-e29759dc9689"),
    "45B5AA": UUID("40bb35fc-5d8c-4c29-ab86-f36882a241df"),
    "D94F70": UUID("99291fca-57bb-48b3-83ea-e73566646b8e"),
    "DD4124": UUID("1fda81bd-cc79-490f-a35b-d576e3d62334"),
    "AD5E99": UUID("3730ec2c-441e-4987-bd4a-b53b479fca4d"),
    "964F4C": UUID("47ab912d-1dde-41e9-a23e-f25722e1ffe6"),
    "91A8D0": UUID("bd60f3ca-73cb-4a52-917e-027cbfae8bbb"),
    "F7CAC9": UUID("4f7f433d-a2b5-4040-9738-844de19f9878"),
    "88B04B": UUID("cd933a32-e8f2-4c59-8772-eab48e84c2e4"),
    "5F4B8B": UUID("d278a5d0-21a2-4110-9f61-61b05d3cafc6"),
    "FF6F61": UUID("9a763c35-0928-4266-b5cc-c8536a81b1d3"),
    "0F4C81": UUID("018cc340-e6ce-7d05-b831-3c62e41f0592"),
    "F5DF4D": UUID("b3dc907e-e6b1-448f-865b-6bbe4a9e3e2c"),
    "939597": UUID("75a80132-6060-4b64-aa60-2d36cc32beb9"),
    "6667AB": UUID("9dcdbc61-c503-4659-8d54-46645821a380"),
    "BB2649": UUID("68771bc2-da49-46c2-bbaf-49770dc9da46"),
    "009473": UUID("557436c0-9d31-4504-ba82-6ddafc93aa2f"),
}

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
        hash = str(
            hashlib.pbkdf2_hmac("sha256", password.encode("ASCII"), salt, 500000)
        )
        if hash == user["hash"]:
            curs.close()
            conn.close()
            return view(*args, **kargs)
        else:
            curs.close()
            conn.close()
            return "Wrong password"

    return inner

def password_validation(input):
    if not type(input) == str:
        return False
    if not(len(input) >= 8 and len(input) <= 15):
        return False
    if not re.search("[-!@#$_+<>.?a-zA-Z0-9]", input):
        return False
    return True


def username_validation(input):
    if not type(input) == str:
        return False
    if not (len(input) >= 3 and len(input) <= 15):
        return False
    if not re.search("[-._a-zA-Z0-9]", input):
        return False
    return True


@bp.post("/")
def create_user():
    conn = psycopg2.connect(DSN)
    username = request.form["username"]
    password_1 = request.form["password_1"]
    password_2 = request.form["password_2"]
    if password_1 == password_2:
        if password_validation(password_1):
            if username_validation(username):
                salt = secrets.token_bytes(16)
                hash = hashlib.pbkdf2_hmac("sha256", password_1.encode("ASCII"), salt, 500000)
                with conn:
                    with conn.cursor() as curs:
                        values = (username, str(salt), str(hash))
                        curs.execute(
                            "INSERT INTO users (username, salt, hash) VALUES (%s,%s,%s) RETURNING user_id;",
                            values,
                        )
                conn.close()
                return "User created"
            else:
                return "Bad username"
        else:
            return "Bad password"
    else:
        return "Passwords do not match"

@bp.get("/")
def get_user_basic_informations():
    return {
        "user_id":session["user_id"],
        "username":session["username"]
    }
    
    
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
            curs.execute("SELECT * FROM delete_user(%s);", values)
            data = curs.fetchone()
            file_id = UUID(data[0])
            filename = ".".join(data)
            if file_id not in PFP_CONVERSION.values():
                path = os.path.join(current_app.config["UPLOAD_FOLDER"], filename)
                if os.path.exists(path):
                    os.remove(path)
            session.clear()
    conn.close()
    return "bhah"


# @bp.patch("/emails")
# @login_required
# def modify_email():
#     conn = psycopg2.connect(DSN)
#     user_id = session["user_id"]
#     email = request.form["email"]
#     with conn:
#         with conn.cursor() as curs:
#             values = (email, user_id)
#             curs.execute(
#                 "UPDATE users SET email = %s WHERE user_id = %s;",
#                 values,
#             )
#     conn.close()
#     return "Email modified"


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

# FIXME?
@bp.patch("/profile-pictures")
@login_required
def modify_pfp():
    if request.form["custom"] == "true":
        file_raw = request.files["profile_picture"]
        file_id = uuid4()
        file_ext = re.split("[.]",file_raw.filename)[-1]
        filename = secure_filename(f"{file_id}.{file_ext}")
        path = os.path.join(current_app.config["UPLOAD_FOLDER"], filename)
        if file_raw.filename != "":
            file = Image.open(file_raw)
            out = file.resize((128, 128))
            out.save(path, optimize=True, quality=85)
            conn = psycopg2.connect(DSN)
            user_id = session["user_id"]
            with conn:
                with conn.cursor() as curs:
                    values = (str(file_id), file_ext, user_id)
                    curs.execute(
                        "UPDATE profiles SET pfp_id = %s, pfp_extension = %s WHERE user_id = %s;",
                        values,
                    )
            conn.close()
            return "changed"
        return "no file attached"

    elif request.form["custom"] == "false":
        if request.form["color"] in PFP_CONVERSION:
            file_id = PFP_CONVERSION[request.form['color']]
            conn = psycopg2.connect(DSN)
            user_id = session["user_id"]
            with conn:
                with conn.cursor() as curs:
                    values = (str(file_id), user_id)
                    curs.execute(
                        "UPDATE profiles SET pfp_id = %s, pfp_extension = 'png' WHERE user_id = %s;",
                        values,
                    )
            conn.close()
        return "changed"
    return "fail"


@bp.get("/<int:user_id>/profile-pictures")
def fetch_pfp(user_id):
    data = None
    conn = psycopg2.connect(DSN)
    with conn:
        with conn.cursor() as curs:
            values = (user_id,)
            curs.execute(
                "SELECT pfp_id, pfp_extension FROM profiles WHERE user_id = %s;",
                values,
            )
            data = curs.fetchone()
    conn.close()
    return send_from_directory(current_app.config["UPLOAD_FOLDER"], ".".join(data))

# FIXME?
@bp.get("/<int:user_id>/comments")
def fetch_user_comments(user_id):
    return_val = None
    conn = psycopg2.connect(DSN)
    with conn:
        with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as curs:
            values = (user_id,)
            curs.execute(
                "SELECT * FROM comments WHERE user_id = %s;",
                values,
            )
            return_val = dict(curs.fetchall())
    conn.close()
    return return_val

# FIXME?
@bp.get("/<int:user_id>/likes")
def fetch_user_likes(user_id):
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


# FIXME? might need an eval
@bp.patch("/links")
def modify_links():
    user_id = session["user_id"]
    links = request.form["links"]
    conn = psycopg2.connect(DSN)
    with conn:
        with conn.cursor() as curs:
            for link in links:
                values = (link, user_id, link)
                curs.execute(
                    "UPDATE profiles SET links = links || ARRAY[%s] WHERE user_id = %s AND NOT links && ARRAY[%s];",
                    values,
                )
    conn.close()
    return "modified"


# FIXME?
@bp.get("/<int:user_id>/links")
def fetch_links(user_id):
    conn = psycopg2.connect(DSN)
    return_val = None
    with conn:
        with conn.cursor() as curs:
            values = (user_id,)
            curs.execute(
                "SELECT links FROM profiles WHERE user_id=%s;",
                values,
            )
            return_val = curs.fetchone()[0]
    conn.close()
    return return_val


# FIXME?
@bp.put("/biographies")
def modify_biopgraphy():
    conn = psycopg2.connect(DSN)
    biography = request.form["biography"]
    user_id = session["user_id"]
    with conn:
        with conn.cursor() as curs:
            values = (biography, user_id)
            curs.execute(
                "UPDATE profiles SET biography=%s WHERE user_id=%s;",
                values,
            )
    conn.close()
    return "modified"


# FIXME?
@bp.get("/<int:user_id>/biographies")
def fetch_biopgraphy(user_id):
    conn = psycopg2.connect(DSN)
    return_val = None
    with conn:
        with conn.cursor() as curs:
            values = (user_id,)
            curs.execute(
                "SELECT biography FROM profiles WHERE user_id=%s;",
                values,
            )
            return_val = curs.fetchone()[0]
    conn.close()
    return return_val
