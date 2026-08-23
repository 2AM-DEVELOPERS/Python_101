from fastapi import APIRouter

router = APIRouter()


@router.get("/items")
def items():
    # Login logic will go here later
    return {
        "message": "item endpoint"
    }