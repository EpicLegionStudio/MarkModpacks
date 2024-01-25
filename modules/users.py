from flask import (
    Blueprint,
    session,
    request,
    redirect,
    url_for,
    send_file,
    current_app
)
from PIL import Image
import psycopg2
import psycopg2.extras
import functools
import hashlib
import secrets
import random
import re
import io


bp = Blueprint("users", __name__, url_prefix="/api/v1/users")
DEFAULT_PFP_CONVERSION = {
    "98B2D1": 1,
    "C74375": 2,
    "BF1932": 3,
    "7BC4C4": 4,
    "E2583E": 5,
    "53B0AE": 6,
    "DECDBE": 7,
    "9B1B30": 8,
    "5A5B9F": 9,
    "F0C05A": 10,
    "45B5AA": 11,
    "D94F70": 12,
    "DD4124": 13,
    "AD5E99": 14,
    "964F4C": 15,
    "91A8D0": 16,
    "F7CAC9": 17,
    "88B04B": 18,
    "5F4B8B": 19,
    "FF6F61": 20,
    "0F4C81": 21,
    "F5DF4D": 22,
    "939597": 23,
    "6667AB": 24,
    "BB2649": 25,
    "009473": 26,
}
CODE_TABLE ={
    "0":{"code":0, "message":"Bug, please report"},
    "1":{"code":1, "message":"User created"},
    "2":{"code": 2, "message": "User already exists"},
    "3":{"code": 3, "message": "Passwords do not match"},
    "4":{"code":4, "message":"Bad password"},
    "5":{"code":5, "message":"Bad username"}
}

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
        conn = psycopg2.connect(current_app.config["DATABASE_DSN"])
        curs = conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor)
        values = (user_id,)
        curs.execute(
            "SELECT * FROM users WHERE user_id = %s;",
            values,
        )
        user = curs.fetchone()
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
    if not (len(input) >= 8 and len(input) <= 15):
        return False
    if re.search("[^\-!@#$_+<>.?a-zA-Z0-9]", input):
        return False
    return True


def username_validation(input):
    if not type(input) == str:
        return False
    if not (len(input) >= 3 and len(input) <= 15):
        return False
    if re.search("[^\-._a-zA-Z0-9]", input):
        return False
    return True

#
@bp.post("/")
def create_user():
    response = CODE_TABLE["0"]
    conn = psycopg2.connect(current_app.config["DATABASE_DSN"])
    username = request.form["username"].strip()
    password_1 = request.form["password_1"]
    password_2 = request.form["password_2"]
    if password_1 != password_2:
        return CODE_TABLE["3"]
    if not password_validation(password_1):
        return CODE_TABLE["4"]
    if not username_validation(username):
        return CODE_TABLE["5"]
    salt = secrets.token_bytes(16)
    hash = hashlib.pbkdf2_hmac("sha256", password_1.encode("ASCII"), salt, 500000)
    pfp_id = random.choice(range(1, 27))
    with conn:
        with conn.cursor() as curs:
            values = (username, str(salt), str(hash), pfp_id)
            try:
                curs.execute("SELECT create_user(%s,%s,%s,%s)", values)
                response = CODE_TABLE["1"]
            except psycopg2.Error as error:
                if error.pgcode == "23505":
                    response = CODE_TABLE["2"]
    conn.close()
    return response

#
@bp.get("/")
@login_required
def get_user_basic_informations():
    return {"user_id": session["user_id"], "username": session["username"]}


#
@bp.delete("/")
@login_required
@check_password
def delete_user():
    conn = psycopg2.connect(current_app.config["DATABASE_DSN"])
    user_id = session["user_id"]
    with conn:
        with conn.cursor() as curs:
            curs.execute("SELECT delete_user(%s);", (user_id,))
            session.clear()
    conn.close()
    return "User deleted"

#
@bp.patch("/usernames")
@login_required
def modify_username():
    conn = psycopg2.connect(current_app.config["DATABASE_DSN"])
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

#
@bp.patch("/passwords")
@login_required
@check_password
def modify_password():
    user_id = session["user_id"]
    new_password = request.form["new_password"]
    salt = secrets.token_bytes(16)
    hash = hashlib.pbkdf2_hmac("sha256", new_password.encode("ASCII"), salt, 500000)
    conn = psycopg2.connect(current_app.config["DATABASE_DSN"])
    with conn:
        with conn.cursor() as curs:
            values = (str(salt), str(hash), user_id)
            curs.execute(
                "UPDATE users SET salt = %s, hash = %s WHERE user_id = %s;",
                values,
            )
    conn.close()
    return "Password modified"

#
@bp.patch("/profile-pictures")
@login_required
def modify_pfp():
    if request.form["custom"] == "true":
        file = request.files["profile_picture"]
        extension = file.filename.split(".")[-1].lower()
        if extension =="jpg":
            extension = "jpeg"
        stream = io.BytesIO()
        img = Image.open(file)
        img = img.resize((400,400))
        img.save(stream, optimize=False, format=extension)
        data = stream.getvalue()
        user_id = session["user_id"]
        conn = psycopg2.connect(current_app.config["DATABASE_DSN"])
        with conn:
            with conn.cursor() as curs:
                values = (user_id, extension, data)
                curs.execute("SELECT create_profile_picture(%s,%s,%s);",values)
        stream.close()
        conn.close()

    elif request.form["custom"] == "false":
        color = request.form["color"]
        if color not in DEFAULT_PFP_CONVERSION: 
            return "Not valid color"
        user_id = session["user_id"]
        pfp_id = DEFAULT_PFP_CONVERSION[color]
        conn = psycopg2.connect(current_app.config["DATABASE_DSN"])
        with conn:
            with conn.cursor() as curs:
                values = (pfp_id, user_id)
                curs.execute("UPDATE profiles SET pfp_id=%s WHERE user_id=%s;", values)
        conn.close()

    return "pfp changed"


#
@bp.get("/<int:user_id>/profile-pictures")
def fetch_pfp(user_id):
    conn = psycopg2.connect(current_app.config["DATABASE_DSN"])
    data = None
    with conn:
        with conn.cursor() as curs:
            curs.execute("SELECT * FROM get_profile_picture(%s);", (user_id,))
            data = curs.fetchone()
    conn.close()
    return send_file(
        io.BytesIO(data[4]),
        mimetype=f"image/{data[3]}",
        download_name=f"{data[0]}.{data[3]}",
    )


#
@bp.get("/<int:user_id>/comments")
def fetch_user_comments(user_id):
    return_val = None
    conn = psycopg2.connect(current_app.config["DATABASE_DSN"])
    with conn:
        with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as curs:
            values = (user_id,)
            curs.execute(
                "SELECT * FROM comments WHERE user_id = %s;",
                values,
            )
            return_val = curs.fetchall()
    conn.close()
    return return_val


#
@bp.get("/<int:user_id>/likes")
def fetch_user_likes(user_id):
    conn = psycopg2.connect(current_app.config["DATABASE_DSN"])
    return_val = None
    with conn:
        with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as curs:
            curs.execute("SELECT * FROM likes WHERE user_id = %s;", (user_id,))
            return_val = curs.fetchall()
    conn.close()
    return return_val

# !! THIS VIEW USES JSON
@bp.put("/links")
def modify_links():
    user_id = session["user_id"]
    data = request.get_json()
    conn = psycopg2.connect(current_app.config["DATABASE_DSN"])
    with conn:
        with conn.cursor() as curs:
            values = (data["links"], user_id)
            curs.execute(
                "UPDATE profiles SET links = %s WHERE user_id = %s;",
                values,
            )
    conn.close()
    return "modified"


#
@bp.get("/<int:user_id>/links")
def fetch_links(user_id):
    conn = psycopg2.connect(current_app.config["DATABASE_DSN"])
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


#
@bp.put("/biographies")
def modify_biopgraphy():
    conn = psycopg2.connect(current_app.config["DATABASE_DSN"])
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


#
@bp.get("/<int:user_id>/biographies")
def fetch_biopgraphy(user_id):
    conn = psycopg2.connect(current_app.config["DATABASE_DSN"])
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
