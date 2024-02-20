from flask import Blueprint, jsonify, session, request, current_app
import psycopg2
import psycopg2.extras
import hashlib

bp = Blueprint("auth", __name__, url_prefix="/api/v1/auth")

# TODO: FIX SESSION ID ?
@bp.post("/login")
def login():
    conn = psycopg2.connect(current_app.config["DATABASE_DSN"])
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
            if user is None:
                return_val = jsonify({"error": "Invalid username"}), 401
            else:
                salt = eval(user["salt"])
                hash = str(hashlib.pbkdf2_hmac("sha256", password, salt, 500000))
                if hash == user["hash"]:
                    session["user_id"] = user["user_id"]
                    session["username"] = user["username"]
                    session["logged_in"] = True
                    RESTRICTED = ("salt", "hash")
                    return_val = {key:user[key] for key in user if key not in RESTRICTED}
                else:
                    return_val = jsonify({"error": "Incorrect username or password"}), 401
    conn.close()
    return return_val

@bp.delete("/logout")
def logout():
    session.clear()
    return "Logged out"
