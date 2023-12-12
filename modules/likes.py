from flask import Blueprint, render_template, session, request, redirect, url_for
from markupsafe import Markup, escape
import psycopg2
import psycopg2.extras
import functools
import json
import datetime

DSN = "dbname=epiclegion user=dev password=101ca88b"
bp = Blueprint("likes", __name__, url_prefix="/api/likes")


def login_required(view):
    @functools.wraps(view)
    def inner(*args, **kargs):
        if "session_id" in session:
            return view(*args, **kargs)
        else:
            return redirect(url_for("routes.auth_page"))

    return inner


@bp.route("/create", methods=["POST", "GET"])
@login_required
def create_like():
    if request.method == "POST":
        conn = psycopg2.connect(DSN)
        user_id = session["user_id"]
        message_id = request.form["message_id"]
        with conn:
            with conn.cursor() as curs:
                values = (user_id, message_id, user_id)
                curs.execute(
                    "UPDATE comments SET liked_by = liked_by || %s WHERE comment_id = %s AND NOT ARRAY[%s] && liked_by",
                    values,
                )
        conn.commit()
        conn.close()
        return "Like created"


@bp.route("/delete", methods=["POST", "GET"])
@login_required
def delete_like():
    if request.method == "POST":
        conn = psycopg2.connect(DSN)
        user_id = session["user_id"]
        message_id = request.form["message_id"]
        with conn:
            with conn.cursor() as curs:
                values = (user_id, message_id)
                curs.execute(
                    "UPDATE comments SET liked_by = ARRAY_REMOVE(liked_by, %s) WHERE comment_id = %s;",
                    values,
                )
        conn.commit()
        conn.close()
        return "Like deleted"


@bp.get("/user", methods=["POST", "GET"])
def fetch_user_likes():
    if request.method == "POST":
        conn = psycopg2.connect(DSN)
        user_id = request.form["user_id"]
        return_val = None
        with conn:
            with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as curs:
                values = user_id
                curs.execute(
                    "SELECT * FROM comments WHERE liked_by && ARRAY[%s];",
                    values,
                )
                return_val = dict(curs.fetchall())
        conn.commit()
        conn.close()
        return json.dumps(return_val)
