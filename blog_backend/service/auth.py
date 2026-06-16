from database.config import users_collection


def authenticate_user(user: str, password: str):
    return users_collection.find_one({
        "user": user,
        "password": password
    })


def get_user_by_username(user: str):
    return users_collection.find_one({"user": user})


def create_user(user: str, password: str):
    result = users_collection.insert_one({
        "user": user,
        "password": password
    })
    return str(result.inserted_id)


def create_new(user_data: dict):
    result = users_collection.insert_one(user_data)
    return str(result.inserted_id)
