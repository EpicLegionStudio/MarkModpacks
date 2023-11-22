from flask import Flask, render_template, session
import csv_manager
import time

app = Flask(__name__)
app.secret_key = 'any random string'

@app.route("/")
def home_page():
    session["userid"] = None
    session["username"] = None
    return render_template("dummy.html", session=session)

app.run(debug=True)



