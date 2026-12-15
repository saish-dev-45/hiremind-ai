
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.user import User

from app.schemas.user import (
    SignupRequest,
    SigninRequest,
    UserResponse
)

from app.schemas.token import TokenResponse

from app.services.auth_service import (
    signup_user,
    signin_user
)

from app.api.dependencies import get_current_user


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


# Signup endpoint
@router.post(
    "/signup",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED
)
def signup(
    user_data: SignupRequest,
    db: Session = Depends(get_db)
):
    return signup_user(db, user_data)


# Signin endpoint
@router.post(
    "/signin",
    response_model=TokenResponse
)
def signin(
    user_data: SigninRequest,
    db: Session = Depends(get_db)
):
    return signin_user(db, user_data)


# Protected profile endpoint
@router.get(
    "/me",
    response_model=UserResponse
)
def get_profile(
    current_user: User = Depends(get_current_user)
):
    return current_user
