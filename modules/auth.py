from flask import Blueprint, render_template, session, request, redirect, url_for, flash
from markupsafe import Markup, escape
import psycopg2
import psycopg2.extras
import functools
import json
import datetime
import hashlib
import secrets

DSN = "dbname=epiclegion user=dev password=101ca88b"
bp = Blueprint("auth", __name__, url_prefix="/api/v1/auth")

# TODO: FIX SESSION ID ?
@bp.post("/login")
def login():
    conn = psycopg2.connect(DSN)
    username = request.form["username"]
    password = request.form["password"].encode("ASCII")
    return_val = None 
    with conn:
        with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as curs:
            values = (username,)
            curs.execute(
                "SELECT * FROM users WHERE username = %s;",
                values,
            )
            user = curs.fetchone()
            salt = eval(user["salt"])
            hash = str(hashlib.pbkdf2_hmac("sha256", password, salt, 500000))
            if hash == user["hash"]:
                session["user_id"] = user["user_id"]
                session["username"] = user["username"]
                session["logged_in"] = True
                RESTRICTED = ("salt", "hash")
                return_val = {key:user[key] for key in user if key not in RESTRICTED}
            else:
                return_val ="Wrong password/user"
    conn.close()
    return return_val 

@bp.delete("/logout")
def logout():
    session.clear()
    return "Logged out"