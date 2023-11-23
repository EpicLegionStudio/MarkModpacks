import csv 
import hashlib
import random 
import secrets
import json
import time
from typing import TypeAlias
import pprint

JSON_data: TypeAlias = str


fieldnames_users = ["user_id","user_name","email","salt","hashed"]
fieldnames_likes = ["message_id","user_id","effect"]
fieldnames_messages = ["message_id","children_ids","parent_id","user_id","message_content"]


class Selector:

    def __init__(self) -> None:
        response = None  
        pass

    def fetch_messages(self) -> JSON_data:
        with open("data/csv/messages.csv", "r") as csv_file:
            messages_csv = {line["message_id"]:line for line in csv.DictReader(csv_file)}
            data = {}
            for message_id in messages_csv:
                if messages_csv[message_id]["parent_id"] == "None":
                    data[message_id] = self.format_subtree(messages_csv[message_id], messages_csv)
            return data

    def format_subtree(self, item_infos, selected_csv):
        children = eval(item_infos["children_ids"])
        nodes = len(children)
        if nodes == 0:
            return item_infos
        else:
            item_infos["children_ids"]=[]
            for child in children:
                item_infos["children_ids"].append({child:self.format_subtree(selected_csv[child], selected_csv)})
            return item_infos


obj = Selector()

pprint.pprint(obj.fetch_messages())