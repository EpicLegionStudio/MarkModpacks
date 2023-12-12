from flask import Blueprint, render_template, session, request, redirect, url_for
from markupsafe import Markup, escape
import functools

bp = Blueprint("routes", __name__)


def login_required(view):
    @functools.wraps(view)
    def inner(*args, **kargs):
        if "session_id" in session:
            return view(*args, **kargs)
        else:
            return redirect(url_for("routes.auth_page"))

    return inner


@bp.route("/")
def index_page():
    return redirect(url_for("routes.home_page"))


@bp.route("/home")
def home_page():
    return render_template("pages/home.html", session=session)


@bp.route("/profile")
@login_required
def profile_page():
    return render_template("pages/profile.html", session=session)


@bp.route("/auth")
def auth_page():
    return render_template("pages/auth.html", session=session)


@bp.route("/logout")
def delete_message():
    session.clear()
    return render_template("pages/home.html", session=session)


@bp.route("/test")
def test_message():
    return render_template("pages/test.html", session=session)
