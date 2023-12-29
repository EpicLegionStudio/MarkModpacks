from flask import Blueprint, render_template, session, request, redirect, url_for
from markupsafe import Markup, escape
import psycopg2
import psycopg2.extras
import functools
import json
import datetime

DSN = "dbname=epiclegion user=dev password=101ca88b"
bp = Blueprint("comments", __name__, url_prefix="/api/v1/comments")

# API - Comments
# | route                                        | description            | method | state |
# |----------------------------------------------|------------------------|--------|-------|
# | api/v1/comments                              | Create comment         | POST   | --    |
# | api/v1/comments/{comment-id}                 | Delete comment         | DELETE | --    |
# | api/v1/comments                              | Modify comment content | PATCH  | --    |
# | api/v1/comments/{parent-comment-id}          | Create reply           | POST   | --    |
# | api/v1/comments                              | Fetch comments         | GET    | --    |
# | api/v1/comments/{comment-id}/likes           | Create a like          | POST   | --    |
# | api/v1/comments/{comment-id}/likes           | Delete a like          | DELETE | --    |


def login_required(view):
    @functools.wraps(view)
    def inner(*args, **kargs):
        if "logged_in" in session:
            return view(*args, **kargs)
        else:
            return redirect(url_for("routes.auth_page"))

    return inner


@bp.post("/")
@login_required
def create_comment():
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
    conn.close()
    return "Comment created"


@bp.post("/<int:parent_id>")
@login_required
def create_reply(parent_id):
    conn = psycopg2.connect(DSN)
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
    conn.close()
    return "Reply created"


@bp.patch("/")
@login_required
def modify_comment():
    user_id = session["user_id"]
    comment_id = request.form["comment_id"]
    content = request.form["content"]
    conn = psycopg2.connect(DSN)
    with conn:
        with conn.cursor() as curs:
            values = (content, comment_id, user_id)
            curs.execute(
                "UPDATE comments SET content = %s WHERE comment_id = %s AND user_id = %s;",
                values,
            )
    conn.close()
    return "Comment modifed"


@bp.delete("/<int:comment_id>")
@login_required
def delete_comment(comment_id):
    user_id = session["user_id"]
    conn = psycopg2.connect(DSN)
    with conn:
        with conn.cursor() as curs:
            values = (comment_id, user_id)
            curs.execute(
                "DELETE FROM comments WHERE comment_id = %s AND user_id = %s;",
                values,
            )
    conn.close()
    return "Comment deleted"


# TODO: ADD USER OBJECT
@bp.get("/")
def fetch_comments():
    response = {}
    conn = psycopg2.connect(DSN)
    with conn:
        with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as curs:
            curs.execute(
                "SELECT comment_id, comments.user_id, parent_id, children_ids, content, creation_time, liked_by, username, pfp_path FROM comments INNER JOIN users ON comments.user_id = users.user_id;"
            )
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


@bp.post("/<int:comment_id>/likes")
@login_required
def create_like(comment_id):
    conn = psycopg2.connect(DSN)
    user_id = session["user_id"]
    with conn:
        with conn.cursor() as curs:
            values = (user_id, comment_id, user_id)
            curs.execute(
                "UPDATE comments SET liked_by = liked_by || ARRAY[%s] WHERE comment_id = %s AND NOT ARRAY[%s] && liked_by;",
                values,
            )
    conn.close()
    return "Like created"


@bp.delete("/<int:comment_id>/likes")
@login_required
def delete_like(comment_id):
    conn = psycopg2.connect(DSN)
    user_id = session["user_id"]
    with conn:
        with conn.cursor() as curs:
            values = (user_id, comment_id)
            curs.execute(
                "UPDATE comments SET liked_by = ARRAY_REMOVE(liked_by, %s) WHERE comment_id = %s;",
                values,
            )
    conn.close()
    return "Like deleted"
