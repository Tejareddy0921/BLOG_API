from pydantic import BaseModel


class LoginDetails(BaseModel):
    user: str
    password: str


class BlogBase(BaseModel):
    name: str
    title: str
    learn: str
    author: str


class BlogCreate(BlogBase):
    id: int | None = None


class BlogDB(BlogBase):
    id: int


# Backward-compatible aliases for the names already used in the project.
login_details = LoginDetails
Blog_db = BlogDB
