# Import SQLAlchemy column types
from sqlalchemy import Column, Integer, String, Text

# Import Base from our database configuration
from ..database import Base


# User class represents the "users" table
# in our PostgreSQL database.
class User(Base):

    # Tell SQLAlchemy which PostgreSQL table
    # this class represents.
    __tablename__ = "users"

    # Primary key.
    # Every user will have a unique ID.
    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    # User's name
    name = Column(
        String(100),
        nullable=False
    )

    # User's email
    #
    # unique=True means two users cannot
    # register using the same email.
    email = Column(
        String(255),
        unique=True,
        nullable=False
    )

    # IMPORTANT:
    # This column will contain the HASHED password,
    # not the user's actual password.
    password = Column(
        String(255),
        nullable=False
    )

    # User's address.
    # nullable=True means it is optional.
    address = Column(
        Text,
        nullable=True
    )