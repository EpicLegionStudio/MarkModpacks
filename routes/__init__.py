from flask import Blueprint, render_template, session, redirect, url_for
from modules.users import DEFAULT_PFP_CONVERSION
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
    return render_template("pages/home.html")


@bp.route("/home")
def home_page():
    return redirect(url_for("routes.index_page"))


@bp.route("/profile")
@login_required
def profile_page():
    return render_template("pages/profile.html")


@bp.route("/auth")
def auth_page():
    return render_template("auth/auth.html")


@bp.route("/settings")
def settings_page():
    return render_template("pages/settings.html")


@bp.route("/inbox")
def inbox_page():
    return render_template("pages/inbox.html")


@bp.route("/test")
def test_message():
    return render_template("pages/APImodels.html", colors=DEFAULT_PFP_CONVERSION)
