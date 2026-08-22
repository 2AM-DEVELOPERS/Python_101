# os allows Python to read environment variables.
import os

from dotenv import load_dotenv

# create_engine creates the connection between
# SQLAlchemy and PostgreSQL.
from sqlalchemy import create_engine

# sessionmaker creates database sessions.
#
# A session is basically our temporary connection
# that we use to perform database operations.
from sqlalchemy.orm import sessionmaker

# declarative_base is used later to create our
# SQLAlchemy models such as the User model.
from sqlalchemy.orm import declarative_base



# Read the .env file.
load_dotenv()

# Get DATABASE_URL from the .env file.
DATABASE_URL = os.getenv("DATABASE_URL")

# using create_engine from alchemy, responsible for communicating to the database.
engine = create_engine(DATABASE_URL)

# SessionLocal will create a new database session
# whenever our application needs to talk to PostgreSQL.
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Base will be used by our SQLAlchemy models
# such as the User model
Base = declarative_base()

# The session is automatically closed after
# the request is finished.
def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()