from flask import Blueprint, render_template, session, request, redirect, url_for
from markupsafe import Markup, escape
import psycopg2
import psycopg2.extras
import functools
import json
import datetime

DSN = "dbname=epiclegion user=dev password=101ca88b"
bp = Blueprint("comments", __name__, url_prefix="/api/comments")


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
def create_comment():
    if request.method == "POST":
        conn = psycopg2.connect(DSN)
        user_id = session["user_id"]
        content = request.form["content"]
        time = datetime.datetime.now()
        with conn:
            with conn.cursor() as curs:
                values = (user_id, content, time)
                curs.execute(
                    "INSERT INTO comments(user_id,content,creation_time) VALUES (%s,%s,%s);",
                    values,
                )
        conn.commit()
        conn.close()
        return "Comment created"


@bp.route("/reply", methods=["POST", "GET"])
@login_required
def reply_comment():
    if request.method == "POST":
        conn = psycopg2.connect(DSN)
        parent_id = int(request.form["parent_id"])
        content = request.form["content"]
        user_id = session["user_id"]
        time = datetime.datetime.now()
        with conn:
            with conn.cursor() as curs:
                child_values = (user_id, parent_id, content, time)
                curs.execute(
                    "INSERT INTO comments (user_id,parent_id,content,creation_time) VALUES (%s,%s,%s,%s) RETURNING comment_id;",
                    child_values,
                )
                comment_id = curs.fetchone()[0]
                parent_values = (comment_id, parent_id)
                curs.execute(
                    "UPDATE comments SET children_ids = children_ids || %s WHERE comment_id = %s;",
                    parent_values,
                )
        conn.commit()
        conn.close()
        return "Reply created"


@bp.route("/modify", methods=["POST", "GET"])
@login_required
def modify_comment():
    if request.method == "POST":
        conn = psycopg2.connect(DSN)
        user_id = session["user_id"]
        comment_id = request.form["message_id"]
        content = request.form["content"]
        with conn:
            with conn.cursor() as curs:
                values = (content, comment_id, user_id)
                curs.execute(
                    "UPDATE comments SET content = %s WHERE comment_id = %s AND user_id = %s;",
                    values,
                )
        conn.commit()
        conn.close()
        return "Comment modifed"


@bp.route("/delete", methods=["POST", "GET"])
@login_required
def delete_comment():
    if request.method == "POST":
        conn = psycopg2.connect(DSN)
        user_id = session["user_id"]
        comment_id = request.form["message_id"]
        with conn:
            with conn.cursor() as curs:
                values = (comment_id, user_id)
                curs.execute(
                    "DELETE FROM comments WHERE comment_id = %s AND user_id = %s;",
                    values,
                )
        conn.commit()
        conn.close()
        return "Comment deleted"


@bp.get("/all")
def fetch_comments():
    conn = psycopg2.connect(DSN)
    response = {}
    with conn:
        with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as curs:
            curs.execute("SELECT * FROM comments;")
            data = curs.fetchall()

            def format_reply(comment):
                children_ids = comment["children_ids"]
                comment["creation_time"] = comment["creation_time"].isoformat()
                comment["children_ids"] = []
                if children_ids == None:
                    return comment
                else:
                    for child_id in children_ids:
                        for row in data:
                            if row["comment_id"] == child_id:
                                comment["children_ids"].append(
                                    {child_id: format_reply(dict(row))}
                                )
                    return comment

            response = {
                row["comment_id"]: format_reply(dict(row))
                for row in data
                if row["parent_id"] == None
            }
    conn.close()
    return json.dumps(response, indent=2)


@bp.get("/user", methods=["POST", "GET"])
def fetch_user_messages():
    if request.method == "POST":
        conn = psycopg2.connect(DSN)
        user_id = request.form["user_id"]
        return_val = None
        with conn:
            with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as curs:
                values = user_id
                curs.execute(
                    "SELECT * FROM comments WHERE user_id = %s;",
                    values,
                )
                return_val = dict(curs.fetchall())
        conn.commit()
        conn.close()
        return json.dumps(return_val)
