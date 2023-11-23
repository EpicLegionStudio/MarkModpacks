import csv 
import hashlib
import random 
import secrets
import json
import time
from typing import TypeAlias


JSON_data: TypeAlias = str


fieldnames_users = ["user_id","user_name","salt","hashed"]
fieldnames_likes = ["message_id","user_id","effect"]
fieldnames_messages = ["message_id","children_ids","parent_id","user_id","message_content","time"]

random.seed(10)


# Management of passwords   
# TODO: add email login option 

def generate_hash(passwrd:str) -> tuple[bytes]:
    password = passwrd.encode("ASCII")
    salt = secrets.token_bytes(16)
    hashed = hashlib.pbkdf2_hmac("sha256", password, salt, 500000)
    return salt, hashed

def verify_password(username:str, passwrd:str) -> bool:
    with open("data/csv/users.csv", "r") as csv_file:
        users_csv = csv.DictReader(csv_file)
        current_users = [[line["salt"], line["hashed"], line["user_name"]] for line in users_csv]
        usersnames = [users[2] for users in current_users]
        if username not in usersnames:
            print(f"""Error: username "{username}" does not exists""")
            return False
        else:
            salt = eval([x[0] for x in current_users if x[2]==username][0])
            hashed = eval([x[1] for x in current_users if x[2]==username][0])
            generated_hash = hashlib.pbkdf2_hmac("sha256", passwrd.encode("ASCII"), salt, 500000)
            if hashed==generated_hash:
                print(f"""Success: Good password""")
                return True
        print(f"""Error: incorrect password """)
        return False
    

# Management of the users 
# TODO: add email column 

def create_user(username:str, password:str) -> str:

    with open("data/csv/users.csv", "r") as csv_file:
        users_csv = csv.DictReader(csv_file)
        current_users = [[line["user_id"], line["user_name"]] for line in users_csv]
        usersnames = [users[1] for users in current_users]
        usersids = [users[0] for users in current_users]
        if username in usersnames:
            return f"""Error: username "{username}" already exists"""
        else:
            userid = ""
            while ((userid in usersids) or userid == ""):
                userid = str(hex(random.randint(1,999_999_999)))
            salt, hashed = generate_hash(password)
            with open("data/csv/users.csv", "a", newline="") as csv_file:
                users_csv = csv.DictWriter(csv_file, fieldnames=fieldnames_users)
                data = {
                    "user_id":f"{userid}",
                    "user_name":f"{username}",
                    "salt":salt,
                    "hashed":hashed
                }
                users_csv.writerow(data)
                return f"""Success: User "{username}" created"""

def modify_username(userid:str, new_username:str) -> str:
    row = None
    old_file = None
    with open("data/csv/users.csv", "r") as csv_file:
        users_csv = [row for row in csv.DictReader(csv_file)]
        old_file = users_csv
        for index,value in enumerate(users_csv):
            if value["user_id"] == userid:
                row=index
        if row==None:
            return "Error: User id not found"
    
    with open("data/csv/users.csv", "w", newline="") as csv_file:
        users_csv = csv.DictWriter(csv_file, fieldnames=fieldnames_users)
        new_row = {
            "user_id":userid, 
            "user_name":new_username, 
            "salt":old_file[row]["salt"],
            "hashed":old_file[row]["hashed"]
            }
        old_file[row] = new_row
        users_csv.writeheader()
        users_csv.writerows(old_file)
    return "Success: User name changed"

def delete_user(userid):
    return None

# Management of likes 
# TODO: REMOVE LIKE ID AND USE ONLY MESSAGE_ID AND USER_ID TO AVOID DUPLICATES
# NOTE: PLEASE RUN delete_like BEFORE create_like TO DELETE PREVIOUS REACTION 

# def create_like(user_id:str, message_id:str, effect:bool) -> str:
#     with open("data/csv/likes.csv", "r") as csv_file:
#         likes_csv = [row for row in csv.DictReader(csv_file)]
#         likes_ids = [row["like_id"] for row in likes_csv]
#         status = any([True for row in likes_csv if (row["message_id"]==message_id and row["user_id"]==user_id)])
#         if status:
#             return "Error: User already liked this comment"
#         else:
#             like_id = ""
#             while ((like_id in likes_ids) or like_id == ""):
#                 like_id = str(hex(random.randint(1,999_999_999)))

#             with open("data/csv/likes.csv", "a", newline="") as csv_file:
#                 likes_csv = csv.DictWriter(csv_file, fieldnames=fieldnames_likes)
#                 data = {"like_id":like_id,
#                         "message_id":message_id,
#                         "user_id":user_id,
#                         "effect":effect
#                         }
#                 likes_csv.writerow(data)
#                 return "Success: Like created"

# def delete_like(user_id:str, like_id:str) -> str:
#     with open("data/csv/likes.csv", "r") as csv_file:
#         likes_csv = [row for row in csv.DictReader(csv_file)]
#         old_file = likes_csv
#         current_likes = {row["like_id"]:row["user_id"] for row in likes_csv}
#         if like_id in current_likes:
#             if current_likes[like_id] == user_id:
#                 row = list(current_likes.keys()).index(like_id)
#                 with open("data/csv/likes.csv", "w", newline="") as csv_file:
#                     likes_csv = csv.DictWriter(csv_file, fieldnames=fieldnames_likes)
#                     old_file.pop(row)
#                     likes_csv.writeheader()
#                     likes_csv.writerows(old_file)
#                     return "Success: Like as been deleted" 
#             else:
#                 return "Error: Permission denied"
#         else:
#             return "Error: Like id does not exist"


# Management of the messages 

# TODO: add errors? 
def create_message(user_id:str,message_content:str,parent_id:str="None") -> str:
    with open("data/csv/messages.csv", "r") as csv_file:
        messages_csv = [line for line in csv.DictReader(csv_file)]
        old_file = messages_csv
        messages_ids = [message["message_id"] for message in messages_csv]
        message_id = ""
        while ((message_id in messages_ids) or message_id == ""):
            message_id = str(hex(random.randint(1,999_999_999)))

        if not(parent_id=="None"):
            row = messages_ids.index(parent_id)
            children:list[str] = eval(messages_csv[row]["children_ids"])
            children.append(message_id)
            with open("data/csv/messages.csv", "w", newline="") as csv_file:
                messages_csv = csv.DictWriter(csv_file, fieldnames=fieldnames_messages)
                new_row = {
                    "message_id":old_file[row]["message_id"],
                    "children_ids":children,
                    "parent_id":old_file[row]["parent_id"],
                    "user_id":old_file[row]["user_id"],
                    "message_content":old_file[row]["message_content"],
                    "time":old_file[row]["time"]
                    }
                old_file[row] = new_row
                messages_csv.writeheader()
                messages_csv.writerows(old_file)

        with open("data/csv/messages.csv", "a", newline="") as csv_file:
            messages_csv = csv.DictWriter(csv_file, fieldnames=fieldnames_messages)
            data = {
                "message_id":message_id,
                "children_ids":"[]",
                "parent_id":parent_id,
                "user_id":user_id,
                "message_content":message_content,
                "time":time.time()
            }
            messages_csv.writerow(data)
            
    return "Sucess: New message created"

def modify_message(user_id:str, message_id:str, new_msg_content:str) -> str:
    with open("data/csv/messages.csv", "r") as csv_file:
        messages_csv = [message for message in csv.DictReader(csv_file)]
        old_file = messages_csv
        messages = {message["message_id"]:message["user_id"] for message in messages_csv}
        if message_id in messages:
            if messages[message_id]==user_id:
                row = list(messages.keys()).index(message_id)
                with open("data/csv/messages.csv", "w", newline="") as csv_file:
                    messages_csv = csv.DictWriter(csv_file, fieldnames=fieldnames_messages)
                    new_row = {"message_id":message_id,
                               "children_ids":old_file[row]["children_ids"],
                               "parent_id":old_file[row]["parent_id"],
                               "user_id":user_id,
                               "message_content":new_msg_content,
                               "time":old_file[row]["time"]
                                }
                    old_file[row] = new_row
                    messages_csv.writeheader()
                    messages_csv.writerows(old_file)
                    return "Success: Message modified" 
            else:
                return "Error: Denied permisson"
        else:
            return "Error: Message does not exist"
      
def delete_message(user_id:str, message_id:str) -> str:
    with open("data/csv/messages.csv", "r") as csv_file:
        messages_csv = {message["message_id"]:message for message in csv.DictReader(csv_file)}
        old_file = messages_csv
        if message_id in messages_csv:
            if messages_csv[message_id]["user_id"]==user_id:

                if not(messages_csv[message_id]["parent_id"]=="None"): 
                    parent_id = messages_csv[message_id]["parent_id"]
                    children = eval(messages_csv[parent_id]["children_ids"])
                    children.remove(message_id)
                    old_file[parent_id]["children_ids"] = children
                    
                if not(messages_csv[message_id]["children_ids"]=="[]"):
                    children_ids = eval(messages_csv[message_id]["children_ids"])
                    for child_id in children_ids:
                        del old_file[child_id]

                del old_file[message_id]
                
                with open("data/csv/messages.csv", "w", newline="") as csv_file:
                    messages_csv = csv.DictWriter(csv_file, fieldnames=fieldnames_messages)
                    messages_csv.writeheader()
                    messages_csv.writerows(list(old_file.values()))
                    return "Success: Message as been deleted" 
            else:
                return "Error: Denied permisson"
        else:
            return "Error: Message does not exist"

# for i in range(int(input("N: "))):
#     x = input("id: ")
#     y = input("message: ")
#     z = input("parent: ")
#     print(create_message(x,y,z))

# for i in range(int(input("N: "))):
#     x = input("id: ")
#     y = input("id msg: ")
#     z = input("message new: ")
#     print(modify_message(x,y,z))

# for i in range(int(input("N: "))):
#     x = input("id: ")
#     y = input("msg id: ")
#     print(delete_message(x,y))

# Fecht data 

class Selector:

    def __init__(self) -> None:
        response = None  
        pass

    def fetch_messages(self) -> JSON_data:
        with open("data/csv/messages.csv", "r") as csv_file:
            messages_csv = [line for line in csv.DictReader(csv_file)]

        return None 

    def users(self) -> JSON_data:
        return None

    def likes(self) -> int:
        return None

# while 1:
#     username = input("Username: ")
#     if username=="1":
#         break
#     password = input("Password: ")
#     print(create_user(username, password))

# while 1:
#     x = input("uid: ")
#     if x=="1":
#         break
#     y = input("message: ")
#     z = input("parent_id: ")
#     print(create_message(x,y,z))

# users = ["bella", "margarita", "arnav", "julie"]
# for i in range(50):
#     x = random.choice(users)
#     y = input("content: ")
#     z = input("parent: ")
#     create_message(x,y,z)