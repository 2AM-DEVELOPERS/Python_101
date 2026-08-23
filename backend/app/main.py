# FastAPI creates our API
from fastapi import FastAPI

from .routes import auth, user, item


# Create our FastAPI application
app = FastAPI()

# Register our API routes
app.include_router(auth.router)
app.include_router(user.router)
# app.include_router(item.router)


@app.get("/")
def root():
    return {"message": "backend live"}
