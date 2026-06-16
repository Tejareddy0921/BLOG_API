from fastapi import FastAPI
from router.Admin import router as auth_router
from router.blog import router as blog_router


app = FastAPI()
app.include_router(auth_router)
app.include_router(blog_router)


@app.get('/')
def get_blog():
    return {'Fastapi':'welcome'}
