from pymongo import MongoClient
import os


MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")

client = MongoClient(MONGO_URI)
db = client["Blog_db"]
blog_collection = db["blogs"]
users_collection = db["users"]


def init_db():
    """Ping MongoDB so startup fails clearly if the database is unavailable."""
    client.admin.command("ping")


