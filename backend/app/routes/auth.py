from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pwdlib import PasswordHash

from ..database import get_db
from ..models.user import User
from ..schemas.user import UserCreate, UserLogin

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)

# PasswordHash handles password hashing and verification.
#
# It uses Argon2 by default.
password_hash = PasswordHash.recommended()


@router.post("/login")
def login(
    user: UserLogin,
    db: Session = Depends(get_db)
):
    valid_email = (
        db.query(User)
        .filter(User.email == user.email)
        .first()
    )
    valid_password = (
        valid_email
        and password_hash.verify(user.password, valid_email.password)
    )
    if not valid_email:
        raise HTTPException(
            status_code=400,
            detail="Invalid email"
        )
    if not valid_password:
        raise HTTPException(
            status_code=400,
            detail="Invalid password"
        )
    current_user ={
            "id": valid_email.id,
            "name": valid_email.name,
            "email": valid_email.email,
            "address": valid_email.address
    }
    # Login logic will go here later
    return {
        "message": "Login endpoint",
        "user": current_user
    }

@router.post("/create-user")
def create_user(
    user: UserCreate,
    db: Session = Depends(get_db)
):
    # Login logic will go here later

    existing_user = (
        db.query(User)
        .filter(User.email == user.email)
        .first()
    )

    # If a user with this email already exists,
    # don't create another account.
    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    hashed_password = password_hash.hash(user.password)

     # Step 3: Create a SQLAlchemy User object
    # -----------------------------------------------------

    new_user = User(
        name=user.name,
        email=user.email,

        # Store the HASH, not the original password.
        password=hashed_password,

        address=user.address
    )

        # Step 4: Add the user to the database session
    # -----------------------------------------------------

    db.add(new_user)


        # Step 5: Save the changes to PostgreSQL
    # -----------------------------------------------------

    db.commit()

    # Refreshing allows SQLAlchemy to get
    # the newly generated ID.
    db.refresh(new_user)

    return {
        "message": "User registered successfully",
        "user": {
            "id": new_user.id,
            "name": new_user.name,
            "email": new_user.email,
            "address": new_user.address
        }
    }