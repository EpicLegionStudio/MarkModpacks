from flask import Blueprint, render_template, session, request, redirect, url_for
from markupsafe import Markup, escape
import functools

bp = Blueprint("routes", __name__)


def login_required(view):
    @functools.wraps(view)
    def inner(*args, **kargs):
        if "logged_in" in session:
            return view(*args, **kargs)
        else:
            return redirect(url_for("routes.auth_page"))

    return inner


@bp.route("/")
def index_page():
    return redirect(url_for("routes.home_page"))


@bp.route("/home")
def home_page():
    return render_template("pages/home.html")


@bp.route("/profile")
@login_required
def profile_page():
    return render_template("pages/users/profile.html")


@bp.route("/auth")
def auth_page():
    return render_template("pages/auth.html")


@bp.route("/settings")
def settings_page():
    return render_template("pages/users/settings.html")


@bp.route("/inbox")
def inbox_page():
    return render_template("pages/users/inbox.html")


@bp.route("/test")
def test_message():
    return render_template("pages/test.html")
