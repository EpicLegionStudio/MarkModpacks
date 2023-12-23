from app import create_app
from api.modules import comments, users, auth

app = create_app()
app.register_blueprint(comments.bp)
app.register_blueprint(users.bp)
app.register_blueprint(auth.bp)
app.run(debug=True)
