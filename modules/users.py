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
bp = Blueprint("users", __name__, url_prefix="/api/users")


def login_required(view):
    @functools.wraps(view)
    def inner(*args, **kargs):
        if "session_id" in session:
            return view(*args, **kargs)
        else:
            return redirect(url_for("routes.auth_page"))

    return inner


@bp.route("/register", methods=["POST", "GET"])
def create_user():
    if request.method == "POST":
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
        conn.commit()
        conn.close()
        return "User created"


@bp.route("/delete", methods=["POST", "GET"])
@login_required
def delete_user():
    pass


@bp.route("/modify/email", methods=["POST", "GET"])
@login_required
def modify_email():
    if request.method == "POST":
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
        conn.commit()
        conn.close()
        return "Email modified"


@bp.route("/modify/username", methods=["POST", "GET"])
@login_required
def modify_username():
    if request.method == "POST":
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
        conn.commit()
        conn.close()
        return "Username modified"


@bp.route("/modify/password", methods=["POST", "GET"])
@login_required
def modify_password():
    pass 


@bp.route("/modify/pfp", methods=["POST", "GET"])
@login_required
def modify_pfp():
    pass
