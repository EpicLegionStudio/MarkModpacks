import csv 
import hashlib
import random 
import secrets
import json
import time
from typing import TypeAlias



JSON_data: TypeAlias = str

random.seed(10)
# Management of passwords   

def generate_hash(passwrd:str) -> bytes:
    password = f"{passwrd}".encode("ASCII")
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

def create_user(username:str, password:str) -> str:

    with open("data/csv/users.csv", "r") as csv_file:
        users_csv = csv.DictReader(csv_file)
        current_users = [[line["user_id"], line["user_name"]] for line in users_csv]
        usersnames = [users[1] for users in current_users]
        usersids = [users[0] for users in current_users]
        if username in usersnames:
            return f"""Error: username "{username}" already exists"""
        else:
            userid = 0
            while (userid in usersids or userid == 0):
                userid = random.randint(1,999999)
            salt, hashed = generate_hash(password)
            with open("data/csv/users.csv", "a", newline="") as csv_file:
                fieldnames = ["user_id","user_name","salt","hashed"]
                users_csv = csv.DictWriter(csv_file, fieldnames=fieldnames)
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
        fieldnames = ["user_id","user_name","salt","hashed"]
        users_csv = csv.DictWriter(csv_file, fieldnames=fieldnames)
        new_row = {
            "user_id":userid, 
            "user_name":new_username, 
            "salt":old_file[row]["salt"],
            "hashed":old_file[row]["hashed"]
            }
        old_file[row] = new_row
        users_csv.writeheader()
        for line in old_file:
            users_csv.writerow(line)
    return "Success: User name changed"

def delete_user(userid):
    return None


# Management of the messages 

def get_messages() -> JSON_data:
    return None 

def create_message(user_id:str, message_id:str) -> str:
    return None

def modify_message(user_id:str, message_id:str) -> str:
    return None

def delete_message(user_id:str, message_id:str) -> str:
    return None

# while 1:
#     username = input("Username: ")
#     if username=="1":
#         break
#     password = input("Password: ")
#     print(create_user(username, password))