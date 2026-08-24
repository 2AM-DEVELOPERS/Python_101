# FastAPI creates our API
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routes import auth, user


# Create our FastAPI application
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register our API routes
app.include_router(auth.router)
app.include_router(user.router)
# app.include_router(item.router)


@app.get("/")
def root():
    return {"message": "backend live"}
