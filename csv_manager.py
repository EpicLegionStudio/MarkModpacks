import csv
import hashlib
import random
import secrets
import json
import time
import tempfile
import pprint
import os
from typing import TypeAlias

JSON_data: TypeAlias = str

FIELDNAMES_LIKES = ["message_id", "user_id"]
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
    "message_content",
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


# Management of the users
# TODO: rewrite properly +
# TODO: verify email is an email before creating

DEFAULT_USER_PFP = "001"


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
        user_id, message_count = None, None
        with open("data/json/variables.json", "r") as json_file:
            variables = json.load(json_file)
            user_id = variables["number_of_users"] + 1
            message_count = variables["number_of_messages"]
        with open("data/json/variables.json", "w") as json_file:
            data = {"number_of_users": user_id, "number_of_messages": message_count}
            json_file.write(json.dumps(data, indent=4))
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
# NOTE: PLEASE RUN delete_like BEFORE create_like TO DELETE PREVIOUS REACTION
class Like:
    def __init__(self) -> None:
        pass

    def create_like(self, user_id: str, message_id: str) -> str:
        with open("data/csv/likes.csv", "r") as csv_file:
            likes_csv = [line for line in csv.DictReader(csv_file)]
            like_already_exist = False
            for line in likes_csv:
                if (line["message_id"] == message_id) and (line["user_id"] == user_id):
                    like_already_exist = True
                    break

            if not (like_already_exist):
                with open("data/csv/likes.csv", "a", newline="") as csv_file:
                    likes_csv = csv.DictWriter(csv_file, fieldnames=FIELDNAMES_LIKES)
                    data = {"message_id": message_id, "user_id": user_id}
                    likes_csv.writerow(data)
                    return "Success: Like has been added"
            else:
                return "Error: Please delete existant data"

    def delete_like(self, user_id: str, message_id: str) -> str:
        with open("data/csv/likes.csv", "r") as csv_file:
            likes_csv = [line for line in csv.DictReader(csv_file)]
            old_file = likes_csv
            like_already_exist = False

            for index, line in enumerate(likes_csv):
                if (line["message_id"] == message_id) and (line["user_id"] == user_id):
                    like_already_exist = True
                    old_file.pop(index)
                    break

            if like_already_exist:
                with open("data/csv/likes.csv", "w", newline="") as csv_file:
                    likes_csv = csv.DictWriter(csv_file, fieldnames=FIELDNAMES_LIKES)
                    likes_csv.writeheader()
                    likes_csv.writerows(old_file)
                    return "Success: Like has been deleted"
            else:
                return "Error: Like does not exist"


# Management of the messages


# TODO: add errors?
class Message:
    def __init__(self) -> None:
        pass

    def create_message(
        self, user_id: str, message_content: str, parent_id: str = "None"
    ) -> str:
        with open("data/csv/messages.csv", "r") as csv_file:
            messages_csv = [line for line in csv.DictReader(csv_file)]
            old_file = messages_csv
            messages_ids = [message["message_id"] for message in messages_csv]
            message_id = ""
            while (message_id in messages_ids) or message_id == "":
                message_id = str(hex(random.randint(1, 999_999_999)))

            if not (parent_id == "None"):
                row = messages_ids.index(parent_id)
                children: list[str] = eval(messages_csv[row]["children_ids"])
                children.append(message_id)
                with open("data/csv/messages.csv", "w", newline="") as csv_file:
                    messages_csv = csv.DictWriter(
                        csv_file, fieldnames=FIELDNAMES_MESSAGES
                    )
                    new_row = {
                        "message_id": old_file[row]["message_id"],
                        "children_ids": children,
                        "parent_id": old_file[row]["parent_id"],
                        "user_id": old_file[row]["user_id"],
                        "message_content": old_file[row]["message_content"],
                        "time": old_file[row]["time"],
                    }
                    old_file[row] = new_row
                    messages_csv.writeheader()
                    messages_csv.writerows(old_file)

            with open("data/csv/messages.csv", "a", newline="") as csv_file:
                messages_csv = csv.DictWriter(csv_file, fieldnames=FIELDNAMES_MESSAGES)
                data = {
                    "message_id": message_id,
                    "children_ids": "[]",
                    "parent_id": parent_id,
                    "user_id": user_id,
                    "message_content": message_content,
                    "time": time.time(),
                }
                messages_csv.writerow(data)

        return "Sucess: New message created"

    def modify_message(
        self, user_id: str, message_id: str, message_content: str
    ) -> str:
        with open("data/csv/messages.csv", "r") as csv_file:
            messages_csv = [message for message in csv.DictReader(csv_file)]
            old_file = messages_csv
            messages = {
                message["message_id"]: message["user_id"] for message in messages_csv
            }
            if message_id in messages:
                if messages[message_id] == user_id:
                    row = list(messages.keys()).index(message_id)
                    with open("data/csv/messages.csv", "w", newline="") as csv_file:
                        messages_csv = csv.DictWriter(
                            csv_file, fieldnames=FIELDNAMES_MESSAGES
                        )
                        new_row = {
                            "message_id": message_id,
                            "children_ids": old_file[row]["children_ids"],
                            "parent_id": old_file[row]["parent_id"],
                            "user_id": user_id,
                            "message_content": message_content,
                            "time": old_file[row]["time"],
                        }
                        old_file[row] = new_row
                        messages_csv.writeheader()
                        messages_csv.writerows(old_file)
                        return "Success: Message modified"
                else:
                    return "Error: Denied permisson"
            else:
                return "Error: Message does not exist"

    def delete_message(self, user_id: str, message_id: str) -> str:
        with open("data/csv/messages.csv", "r") as csv_file:
            messages_csv = {
                message["message_id"]: message for message in csv.DictReader(csv_file)
            }
            old_file = messages_csv
            if message_id in messages_csv:
                if messages_csv[message_id]["user_id"] == user_id:
                    if not (messages_csv[message_id]["parent_id"] == "None"):
                        parent_id = messages_csv[message_id]["parent_id"]
                        children = eval(messages_csv[parent_id]["children_ids"])
                        children.remove(message_id)
                        old_file[parent_id]["children_ids"] = children

                    if not (messages_csv[message_id]["children_ids"] == "[]"):
                        children_ids = eval(messages_csv[message_id]["children_ids"])
                        for child_id in children_ids:
                            del old_file[child_id]

                    del old_file[message_id]

                    with open("data/csv/messages.csv", "w", newline="") as csv_file:
                        messages_csv = csv.DictWriter(
                            csv_file, fieldnames=FIELDNAMES_MESSAGES
                        )
                        messages_csv.writeheader()
                        messages_csv.writerows(list(old_file.values()))
                        return "Success: Message as been deleted"
                else:
                    return "Error: Denied permisson"
            else:
                return "Error: Message does not exist"


# Fecht data


class Selector:
    def __init__(self) -> None:
        pass

    def fetch_messages(self) -> JSON_data:
        with open("data/csv/messages.csv", "r") as csv_file:
            messages_csv = {
                line["message_id"]: line for line in csv.DictReader(csv_file)
            }
            data = {}
            for message_id in messages_csv:
                if messages_csv[message_id]["parent_id"] == "None":
                    data[message_id] = self.format_subtree(
                        messages_csv[message_id], messages_csv
                    )
            return json.dumps(data, indent=2)

    def format_subtree(self, item_infos, selected_csv):
        children = eval(item_infos["children_ids"])
        amount_of_nodes = len(children)
        user_infos = self.fetch_user_info(item_infos["user_id"])
        item_infos["username"] = user_infos["username"]
        item_infos["pfp_url"] = user_infos["pfp_url"]
        item_infos["likes_count"] = self.fetch_likes(item_infos["message_id"])
        item_infos["children_ids"] = []
        if amount_of_nodes == 0:
            return item_infos
        else:
            for child in children:
                item_infos["children_ids"].append(
                    {child: self.format_subtree(selected_csv[child], selected_csv)}
                )
            return item_infos

    # TODO: test this to make sure it doesnt have bugs
    def fetch_user_info(self, user_id: str) -> dict[str]:
        with open("data/csv/users.csv", "r") as csv_file:
            users_csv = csv.DictReader(csv_file)
            for line in users_csv:
                if line["user_id"] == user_id:
                    return {
                        "username": line["username"],
                        "pfp_url": f"static/images/PFP/image_part_{line['pfp_id']}.jpg",
                    }
        return "."

    # TODO: test this to make sure it doesnt have bugs
    def fetch_likes(self, message_id: str) -> int:
        with open("data/csv/likes.csv", "r") as csv_file:
            likes_csv = csv.DictReader(csv_file)
            total_likes = 0
            for line in likes_csv:
                if line["message_id"] == message_id:
                    total_likes += 1
            return total_likes

    def fetch_email(self, user_id) -> JSON_data:
        return None


myMessages = Message()
myLikes = Like()
myUsers = User()
mySelector = Selector()
