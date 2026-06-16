from fastapi import APIRouter, HTTPException
from database.config import blog_collection
from models.model import BlogCreate, BlogDB

router = APIRouter(prefix="/blogs", tags=["Blogs"])


@router.get("/")
def Blog_see_all():
    blogs = list(blog_collection.find({}, {"_id": 0}))
    return blogs


@router.post("/")
def Blog_add(blog: BlogCreate):
    blog_data = blog.model_dump()

    if blog_data["id"] is None:
        last_blog = blog_collection.find_one(sort=[("id", -1)])
        blog_data["id"] = (last_blog["id"] + 1) if last_blog else 1

    blog_to_create = BlogDB(**blog_data)

    existing_blog = blog_collection.find_one({"id": blog_to_create.id})
    if existing_blog:
        raise HTTPException(status_code=409, detail="Blog already exists")

    result = blog_collection.insert_one(blog_to_create.model_dump())

    return {
        "message": "Blog created successfully",
        "blog_id": blog_to_create.id,
        "mongo_id": str(result.inserted_id)
    }


@router.put("/{blog_id}")
def Blog_Edit(blog_id: int, data: dict):
    result = blog_collection.update_one(
        {"id": blog_id},
        {"$set": data}
    )

    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Blog not found")

    return {"message": "Blog updated successfully"}


@router.delete("/{blog_id}")
def Blog_delete(blog_id: int):
    result = blog_collection.delete_one({"id": blog_id})

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Blog not found"
        )

    return {
        "message": "Blog deleted successfully"
    }
