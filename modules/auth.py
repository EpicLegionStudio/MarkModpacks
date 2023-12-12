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
bp = Blueprint("auth", __name__, url_prefix="/api/auth")

# TODO: FIX SESSION ID 
@bp.route("/login", methods=["POST", "GET"])
def login():
    if request.method == "POST":
        conn = psycopg2.connect(DSN)
        identification = request.form["identification"]
        password = request.form["password"].encode("ASCII")
        return_redirect = None 
        with conn:
            with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as curs:
                values = (identification, identification)
                curs.execute(
                    "SELECT * FROM users WHERE username = %s OR email = %s;",
                    values,
                )
                user = curs.fetchone()
                salt = eval(user["salt"])
                print(salt)
                hash = str(hashlib.pbkdf2_hmac("sha256", password, salt, 500000))
                if hash == user["hash"]:
                    session["user_id"] = user["user_id"]
                    session["session_id"] = 123
                    return_redirect = redirect(url_for("routes.profile_page"))
                else:
                    # TODO: modify this
                    flash("no")
                    return_redirect = redirect(url_for("routes.auth_page"))
        conn.close()
        return return_redirect
