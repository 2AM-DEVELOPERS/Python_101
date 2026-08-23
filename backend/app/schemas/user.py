# BaseModel is provided by Pydantic.
# FastAPI uses Pydantic to validate incoming JSON.
from pydantic import BaseModel


# This describes the data required when
# someone creates/registers a new user.
class UserCreate(BaseModel):

    # User's name
    name: str

    # User's email
    email: str

    # User's password
    password: str

    # Address is optional.
    address: str | None = None


# This describes the data required
# when someone tries to log in.
class UserLogin(BaseModel):

    # Email used for login
    email: str

    # Password used for login
    password: str