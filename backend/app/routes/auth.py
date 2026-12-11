from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.schemas.user import SignupRequest, SigninRequest,UserResponse
from app.services.auth_service import signup_user, signin_user


router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/signup", response_model=UserResponse)
def signup(request: SignupRequest, db: Session = Depends(get_db)):
    """
    Endpoint for user signup.
    """
    return signup_user(data=request, db=db)

@router.post("/signin", response_model=UserResponse)
def signin(data: SigninRequest, db: Session = Depends(get_db)):

    return signin_user(data, db)