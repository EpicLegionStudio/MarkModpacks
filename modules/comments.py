from flask import Blueprint, session, request, redirect, url_for, current_app
import psycopg2
import psycopg2.extras
import functools


bp = Blueprint("comments", __name__, url_prefix="/api/v1/comments")

def login_required(view):
    @functools.wraps(view)
    def inner(*args, **kargs):
        if "logged_in" in session:
            return view(*args, **kargs)
        else:
            return redirect(url_for("routes.auth_page"))

    return inner

#
@bp.post("/")
@login_required
def create_comment():
    conn = psycopg2.connect(current_app.config["DATABASE_DSN"])
    user_id = session["user_id"]
    content = request.form["content"]
    with conn:
        with conn.cursor() as curs:
            values = (user_id, content)
            curs.execute(
                "INSERT INTO comments(user_id,content,creation_time) VALUES (%s,%s, CURRENT_TIMESTAMP);",
                values,
            )
    conn.close()
    return "Comment created"

#
@bp.post("/<int:parent_id>")
@login_required
def create_reply(parent_id):
    conn = psycopg2.connect(current_app.config["DATABASE_DSN"])
    content = request.form["content"]
    user_id = session["user_id"]
    with conn:
        with conn.cursor() as curs:
            curs.execute("SELECT create_reply(%s,%s,%s);", (user_id, parent_id, content))
    conn.close()
    return "Reply created"

#
@bp.patch("/<int:comment_id>")
@login_required
def modify_comment(comment_id):
    user_id = session["user_id"]
    content = request.form["content"]
    conn = psycopg2.connect(current_app.config["DATABASE_DSN"])
    with conn:
        with conn.cursor() as curs:
            values = (content, comment_id, user_id)
            curs.execute(
                "UPDATE comments SET content = %s WHERE comment_id = %s AND user_id = %s;",
                values,
            )
    conn.close()
    return "Comment modifed"

#
@bp.delete("/<int:comment_id>")
@login_required
def delete_comment(comment_id):
    user_id = session["user_id"]
    conn = psycopg2.connect(current_app.config["DATABASE_DSN"])
    with conn:
        with conn.cursor() as curs:
            curs.execute("SELECT delete_comment(%s,%s);", (user_id, comment_id))
    conn.close()
    return "Comment deleted"


# fix? time based on user location if possible
@bp.get("/")
def fetch_comments():
    response = {}
    conn = psycopg2.connect(current_app.config["DATABASE_DSN"])
    with conn:
        with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as curs:
            curs.execute(
                "SELECT comment_id, parent_id, children_ids, content, comments.creation_time, total_likes, users.user_id, username FROM comments INNER JOIN users USING(user_id);"
            )
            data = curs.fetchall()
            def format_reply(comment):
                children_ids = comment["children_ids"]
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
    return response


@bp.put("/<int:comment_id>/likes")
@login_required
def toggle_like(comment_id):
    conn = psycopg2.connect(current_app.config["DATABASE_DSN"])
    user_id = session["user_id"]
    state = False
    with conn:
        with conn.cursor() as curs:
            curs.execute("SELECT toggle_like(%s,%s)",(user_id, comment_id))
            state = curs.fetchone()[0]
    conn.close()
    return {"comment_id":comment_id, "state":state}

# fix? time based on user location if possible
@bp.get("/<int:comment_id>")
def fetch_comment(comment_id):
    conn = psycopg2.connect(current_app.config["DATABASE_DSN"])
    data = None
    with conn:
        with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as curs:
            curs.execute("SELECT * FROM comments WHERE comment_id = %s;",(comment_id,))
            data = curs.fetchone()
    conn.close()
    return data
