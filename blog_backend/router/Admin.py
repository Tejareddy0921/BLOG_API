from fastapi import APIRouter, HTTPException
from models.model import LoginDetails
from service.auth import authenticate_user, create_user, get_user_by_username

router = APIRouter(prefix="/auth", tags=["Auth"])


@router.post("/signin")
def login(data: LoginDetails):
    user = data.user.strip()
    password = data.password.strip()

    if not user or not password:
        raise HTTPException(status_code=400, detail="User and password are required")

    try:
        existing_user = get_user_by_username(user)

        if existing_user:
            authenticated_user = authenticate_user(user, password)
            if not authenticated_user:
                raise HTTPException(status_code=401, detail="Invalid password")

            return {"message": "Login successful", "user": user}

        user_id = create_user(user, password)

        return {
            "message": "New user created successfully",
            "user": user,
            "user_id": user_id
        }
    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


