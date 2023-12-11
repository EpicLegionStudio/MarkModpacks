from flask import Blueprint, render_template, session, request, redirect, url_for
from markupsafe import Markup, escape

bp = Blueprint("routes", __name__)


@bp.route("/")
def index_page():
    return redirect(url_for("routes.home_page"))


@bp.route("/home")
def home_page():
    return render_template("pages/home.html", session=session)


@bp.route("/profile")
def profile_page():
    print(session)
    return render_template("pages/profile.html", session=session)


@bp.route("/auth")
def auth_page():
    session["session_id"] = "yes"
    session["user_id"] = 1
    print(session)
    return render_template("pages/auth.html", session=session)


@bp.route("/logout")
def delete_message():
    session.clear()
    return render_template("pages/home.html", session=session)


@bp.route("/test")
def test_message():
    print(session)
    return render_template("pages/test.html", session=session)
