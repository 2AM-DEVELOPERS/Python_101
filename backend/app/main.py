# FastAPI creates our API
from fastapi import FastAPI, Depends

# Session is used to communicate with PostgreSQL
from sqlalchemy.orm import Session

# Import our database session function
from .database import get_db


# Create our FastAPI application
app = FastAPI()


@app.get("/")
def root():
    return {"message": "backend live"}


# Database connection test
@app.get("/db-test")
def database_test(
    #call kore get_db() and start kre session jkhn FastAPI receives a request to this endpoint.
    db: Session = Depends(get_db)
):

    # We don't need to execute a query yet.
    # If FastAPI successfully creates the database
    # session, our connection configuration is working.

    return {
        "message": "Database connection successful"
    }