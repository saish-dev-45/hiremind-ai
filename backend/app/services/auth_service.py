
from sqlalchemy.orm import Session
from fastapi import HTTPException, status

from app.models.user import User

from app.core.security import (
    hash_password,
    verify_password,
    create_access_token
)


# 1. Signup service
def signup_user(db: Session, user_data):

    # Check whether email already exists
    existing_user = db.query(User).filter(
        User.email == user_data.email
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )

    # Hash password
    hashed_password = hash_password(
        user_data.password
    )

    # Create new user
    new_user = User(
        name=user_data.name,
        email=user_data.email,
        password=hashed_password
    )

    # Save user in database
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user


# 2. Signin service
def signin_user(db: Session, user_data):

    # Find user by email
    user = db.query(User).filter(
        User.email == user_data.email
    ).first()

    # Verify credentials
    if not user or not verify_password(
        user_data.password,
        user.password
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    # Generate JWT access token
    access_token = create_access_token(
        data={
            "sub": str(user.id)
        }
    )

    # Return token
    return {
        "access_token": access_token,
        "token_type": "bearer"
    }
