from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..models.user import User

router = APIRouter()


@router.get("/users")
def users(db: Session = Depends(get_db)):
    # Login logic will go here later
    all_users = db.query(User).all()
    return {
        "message": "User registered successfully",
        "user": [
            {
                "id": user.id,
                "name": user.name,
                "email": user.email,
                "address": user.address
            }
            for user in all_users
        ]
    }