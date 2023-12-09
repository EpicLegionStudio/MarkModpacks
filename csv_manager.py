import csv
import hashlib
import random
import secrets
import json
import time
import tempfile
import pprint
import os

DEFAULT_USER_PFP = "001"
FIELDNAMES_LIKES = ["user_id", "message_id"]
FIELDNAMES_USERS = [
    "user_id",
    "username",
    "email",
    "pfp_id",
    "salt",
    "hashed",
]
FIELDNAMES_MESSAGES = [
    "message_id",
    "children_ids",
    "parent_id",
    "user_id",
    "content",
    "time",
]

random.seed(10)

# Management of passwords
# TODO: add email login option


def generate_hash(passwrd: str) -> tuple[bytes, bytes]:
    password = passwrd.encode("ASCII")
    salt = secrets.token_bytes(16)
    hashed = hashlib.pbkdf2_hmac("sha256", password, salt, 500000)
    return (salt, hashed)


# TODO: RETURN USERID FOR FRONTEND TO USE
def verify_password(username: str, passwrd: str) -> tuple[bool, str]:
    with open("data/csv/users.csv", "r") as csv_file:
        users_csv = csv.DictReader(csv_file)
        current_users = [
            [line["salt"], line["hashed"], line["username"]] for line in users_csv
        ]
        usersnames = [users[2] for users in current_users]
        if username not in usersnames:
            return (False, f"""Error: username "{username}" does not exists""")
        else:
            salt = eval([x[0] for x in current_users if x[2] == username][0])
            hashed = eval([x[1] for x in current_users if x[2] == username][0])
            generated_hash = hashlib.pbkdf2_hmac(
                "sha256", passwrd.encode("ASCII"), salt, 500000
            )
            if hashed == generated_hash:
                return (True, f"Success: Good password")
        return (False, f"Error: incorrect password")


def fetch_variables(new_users: int = 0, new_messages: int = 0) -> tuple[int, int]:
    user_count, message_count = None, None
    with open("data/json/variables.json", "r") as json_file:
        variables = json.load(json_file)
        user_count = variables["number_of_users"] + new_users
        message_count = variables["number_of_messages"] + new_messages
    with open("data/json/variables.json", "w") as json_file:
        data = {"number_of_users": user_count, "number_of_messages": message_count}
        json_file.write(json.dumps(data, indent=2))
    return (user_count, message_count)


# Management of the users
# TODO: rewrite properly +
# TODO: verify email is an email before creating


class User:
    def __init__(self) -> None:
        pass

    def create_user(self, username: str, email: str, password: str) -> str:
        with open("data/csv/users.csv", "r") as csv_file:
            users_csv = csv.DictReader(csv_file)
            for line in users_csv:
                if line["username"] == username:
                    return "Error: Username already in use"
                if line["email"] == email:
                    return "Error: Email already in use"
        salt, hashed = generate_hash(password)
        user_id, _ = fetch_variables(new_users=1)
        with open("data/csv/users.csv", "a", newline="") as csv_file:
            users_csv = csv.DictWriter(csv_file, fieldnames=FIELDNAMES_USERS)
            data = {
                "user_id": user_id,
                "username": username,
                "email": email,
                "pfp_id": DEFAULT_USER_PFP,
                "salt": salt,
                "hashed": hashed,
            }
            users_csv.writerow(data)
            return "Success: User created"

    def modify_username(self, user_id: str, new_username: str) -> str:
        with open("data/csv/users.csv", "r") as csv_file:
            users_csv = csv.DictReader(csv_file)
            new_file = open("data/csv/new_users.csv", "a", newline="")
            new_csv = csv.DictWriter(new_file, fieldnames=FIELDNAMES_USERS)
            new_csv.writeheader()
            return_message = "Fail: Could not find the user"
            for line in users_csv:
                if line["username"] == new_username:
                    new_file.close()
                    os.remove("data/csv/new_users.csv")
                    return "Error: Username already in use"
                elif line["user_id"] == user_id:
                    data = {
                        "user_id": user_id,
                        "username": new_username,
                        "email": line["email"],
                        "pfp_id": line["pfp_id"],
                        "salt": line["salt"],
                        "hashed": line["hashed"],
                    }
                    new_csv.writerow(data)
                    return_message = "Sucess: Username changed"
                else:
                    new_csv.writerow(line)
            new_file.close()
        if os.path.exists("data/csv/new_users.csv"):
            os.remove("data/csv/users.csv")
            os.rename("data/csv/new_users.csv", "data/csv/users.csv")
        return return_message

    def modify_pfp(self, user_id: str, new_pfp_id: str) -> str:
        with open("data/csv/users.csv", "r") as csv_file:
            users_csv = csv.DictReader(csv_file)
            new_file = open("data/csv/new_users.csv", "a", newline="")
            new_csv = csv.DictWriter(new_file, fieldnames=FIELDNAMES_USERS)
            new_csv.writeheader()
            return_message = "Fail: Could not find the user"
            for line in users_csv:
                if line["user_id"] == user_id:
                    data = {
                        "user_id": user_id,
                        "username": line["username"],
                        "email": line["email"],
                        "pfp_id": new_pfp_id,
                        "salt": line["salt"],
                        "hashed": line["hashed"],
                    }
                    new_csv.writerow(data)
                    return_message = "Sucess: Profile picture changed"
                else:
                    new_csv.writerow(line)
            new_file.close()
        if os.path.exists("data/csv/new_users.csv"):
            os.remove("data/csv/users.csv")
            os.rename("data/csv/new_users.csv", "data/csv/users.csv")
        return return_message

    def modify_email(self, user_id: str, new_email: str) -> str:
        with open("data/csv/users.csv", "r") as csv_file:
            users_csv = csv.DictReader(csv_file)
            new_file = open("data/csv/new_users.csv", "a", newline="")
            new_csv = csv.DictWriter(new_file, fieldnames=FIELDNAMES_USERS)
            new_csv.writeheader()
            return_message = "Fail: Could not find the user"
            for line in users_csv:
                if line["email"] == new_email:
                    new_file.close()
                    os.remove("data/csv/new_users.csv")
                    return "Error: Email already in use"
                elif line["user_id"] == user_id:
                    data = {
                        "user_id": user_id,
                        "username": line["username"],
                        "email": new_email,
                        "pfp_id": line["pfp_id"],
                        "salt": line["salt"],
                        "hashed": line["hashed"],
                    }
                    new_csv.writerow(data)
                    return_message = "Sucess: Email changed"
                else:
                    new_csv.writerow(line)
            new_file.close()
        if os.path.exists("data/csv/new_users.csv"):
            os.remove("data/csv/users.csv")
            os.rename("data/csv/new_users.csv", "data/csv/users.csv")
        return return_message

    def delete_user(self, user_id):
        return None


# Management of likes
class Like:
    def __init__(self) -> None:
        pass

    def create_like(self, user_id: str, message_id: str) -> str:
        with open("data/csv/likes.csv", "r+", newline="") as csv_file:
            likes_csv = csv.DictReader(csv_file)
            for line in likes_csv:
                if line["message_id"] == message_id and line["user_id"] == user_id:
                    return "Fail: Like already exists"
            data = {"message_id": message_id, "user_id": user_id}
            likes_csv = csv.DictWriter(csv_file, fieldnames=FIELDNAMES_LIKES)
            likes_csv.writerow(data)
            return "Succes: Like created"

    def delete_like(self, user_id: str, message_id: str) -> str:
        with open("data/csv/likes.csv", "r") as csv_file:
            likes_csv = csv.DictReader(csv_file)
            new_file = open("data/csv/new_likes.csv", "a", newline="")
            new_csv = csv.DictWriter(new_file, fieldnames=FIELDNAMES_LIKES)
            new_csv.writeheader()
            return_message = "Fail: Could not find the like"
            for line in likes_csv:
                if line["message_id"] == message_id and line["user_id"] == user_id:
                    return_message = "Sucess: Like deleted"
                else:
                    new_csv.writerow(line)
            new_file.close()
        if os.path.exists("data/csv/new_likes.csv"):
            os.remove("data/csv/likes.csv")
            os.rename("data/csv/new_likes.csv", "data/csv/likes.csv")
        return return_message


# Management of the messages


# TODO: add errors?
class Message:
    def __init__(self) -> None:
        pass

    def create_message(self, user_id: str, content: str, parent_id: str) -> str:
        _, message_id = fetch_variables(new_messages=1)
        if parent_id != "None":
            with open("data/csv/messages.csv", "r") as csv_file:
                messages_csv = csv.DictReader(csv_file)
                new_file = open("data/csv/new_messages.csv", "a", newline="")
                new_csv = csv.DictWriter(new_file, fieldnames=FIELDNAMES_MESSAGES)
                new_csv.writeheader()
                for line in messages_csv:
                    if line["message_id"] == parent_id:
                        children_ids: list = eval(line["children_ids"])
                        children_ids.append(message_id)
                        data = {
                            "message_id": line["message_id"],
                            "children_ids": children_ids,
                            "parent_id": line["parent_id"],
                            "user_id": line["user_id"],
                            "content": line["content"],
                            "time": line["time"],
                        }
                        new_csv.writerow(data)
                    else:
                        new_csv.writerow(line)
                new_file.close()
            if os.path.exists("data/csv/new_messages.csv"):
                os.remove("data/csv/messages.csv")
                os.rename("data/csv/new_messages.csv", "data/csv/messages.csv")

        with open("data/csv/messages.csv", "a", newline="") as csv_file:
            messages_csv = csv.DictWriter(csv_file, fieldnames=FIELDNAMES_MESSAGES)
            data = {
                "message_id": message_id,
                "children_ids": [],
                "parent_id": parent_id,
                "user_id": user_id,
                "content": content,
                "time": time.time(),
            }
            messages_csv.writerow(data)
            return "Sucess: New message created"

    def modify_message(self, message_id: str, new_content: str) -> str:
        with open("data/csv/messages.csv", "r") as csv_file:
            messages_csv = csv.DictReader(csv_file)
            new_file = open("data/csv/new_messages.csv", "a", newline="")
            new_csv = csv.DictWriter(new_file, fieldnames=FIELDNAMES_MESSAGES)
            new_csv.writeheader()
            return_message = "Fail: Could not find message"
            for line in messages_csv:
                if line["message_id"] == message_id:
                    data = {
                        "message_id": line["message_id"],
                        "children_ids": line["children_ids"],
                        "parent_id": line["parent_id"],
                        "user_id": line["user_id"],
                        "content": new_content,
                        "time": line["time"],
                    }
                    new_csv.writerow(data)
                    return_message = "Sucess: Message modified"

                else:
                    new_csv.writerow(line)
            new_file.close()
        if os.path.exists("data/csv/new_messages.csv"):
            os.remove("data/csv/messages.csv")
            os.rename("data/csv/new_messages.csv", "data/csv/messages.csv")
        return return_message

    def delete_message(self, message_id: str) -> str:
        parent_id = "None"
        return_message = "Fail: Could not find message"
        with open("data/csv/messages.csv", "r") as csv_file:
            messages_csv = csv.DictReader(csv_file)
            new_file = open("data/csv/new_messages.csv", "a", newline="")
            new_csv = csv.DictWriter(new_file, fieldnames=FIELDNAMES_MESSAGES)
            new_csv.writeheader()
            for line in messages_csv:
                if line["message_id"] == message_id:
                    parent_id = line["parent_id"]
                    return_message = "Success: Message deleted"
                else:
                    new_csv.writerow(line)
            new_file.close()
        if os.path.exists("data/csv/new_messages.csv"):
            os.remove("data/csv/messages.csv")
            os.rename("data/csv/new_messages.csv", "data/csv/messages.csv")

        if parent_id != "None":
            with open("data/csv/messages.csv", "r") as csv_file:
                messages_csv = csv.DictReader(csv_file)
                new_file = open("data/csv/new_messages.csv", "a", newline="")
                new_csv = csv.DictWriter(new_file, fieldnames=FIELDNAMES_MESSAGES)
                new_csv.writeheader()
                for line in messages_csv:
                    if line["message_id"] == parent_id:
                        children_ids: list = eval(line["children_ids"])
                        children_ids.remove(message_id)
                        data = {
                            "message_id": line["message_id"],
                            "children_ids": children_ids,
                            "parent_id": line["parent_id"],
                            "user_id": line["user_id"],
                            "content": line["content"],
                            "time": line["time"],
                        }
                        new_csv.writerow(data)
                    else:
                        new_csv.writerow(line)
                new_file.close()
            if os.path.exists("data/csv/new_messages.csv"):
                os.remove("data/csv/messages.csv")
                os.rename("data/csv/new_messages.csv", "data/csv/messages.csv")
        return return_message


# Fecht data


class Selector:
    def __init__(self) -> None:
        pass

    def fetch_messages(self) -> dict:
        with open("data/csv/messages.csv", "r") as csv_file:
            messages_csv = csv.DictReader(csv_file)
            response = {}
            for idx, line in enumerate(messages_csv):
                if line["parent_id"] == "None":
                    response[idx] = self.format_subtree_messages(line)
            return response

    def format_subtree_messages(self, line_content):
        children_ids = eval(line_content["children_ids"])
        amount_of_nodes = len(children_ids)
        user_details = self.fetch_user(line_content["user_id"])
        likes_users_ids = self.fetch_likes(line_content["message_id"])
        line_content["username"] = user_details["username"]
        line_content["pfp_url"] = user_details["pfp_url"]
        line_content["likes_users_ids"] = likes_users_ids
        line_content["children_ids"] = []
        if amount_of_nodes == 0:
            return line_content
        else:
            for child_index, child_id in enumerate(children_ids):
                with open("data/csv/messages.csv", "r") as csv_file:
                    messages_csv = csv.DictReader(csv_file)
                    for line in messages_csv:
                        if line["message_id"] == str(child_id):
                            line_content["children_ids"].append(
                                {child_index: self.format_subtree_messages(line)}
                            )
            return line_content

    # TODO: test this to make sure it doesnt have bugs
    def fetch_user(self, user_id: str) -> dict:
        with open("data/csv/users.csv", "r") as csv_file:
            users_csv = csv.DictReader(csv_file)
            for line in users_csv:
                if line["user_id"] == user_id:
                    return {
                        "username": line["username"],
                        "email": line["email"],
                        "pfp_url": f"static/images/PFP/image_part_{line['pfp_id']}.jpg",
                    }
        return {}

    # TODO: test this to make sure it doesnt have bugs
    def fetch_likes(self, message_id: str) -> list:
        with open("data/csv/likes.csv", "r") as csv_file:
            likes_csv = csv.DictReader(csv_file)
            return [
                line["user_id"]
                for line in likes_csv
                if line["message_id"] == message_id
            ]

    def fetch_user_likes(self, user_id: str) -> list:
        with open("data/csv/likes.csv", "r") as csv_file:
            likes_csv = csv.DictReader(csv_file)
            return [
                line["message_id"] for line in likes_csv if line["user_id"] == user_id
            ]

    def fetch_user_messages(self, user_id: str) -> dict:
        with open("data/csv/messages.csv", "r") as csv_file:
            messages_csv = csv.DictReader(csv_file)
            return {
                idx: line
                for idx, line in enumerate(messages_csv)
                if line["user_id"] == user_id
            }

    def fetch_message_by_id(self, message_id: str) -> dict:
        with open("data/csv/messages.csv", "r") as csv_file:
            messages_csv = csv.DictReader(csv_file)
            return [line for line in messages_csv if line["message_id"] == message_id][
                0
            ]


myMessages = Message()
myLikes = Like()
myUsers = User()
mySelector = Selector()
