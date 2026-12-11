from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.models.user import User
from app.core.security import verify_password,hash_password


#Code for signup the user
def signup_user(db:Session,data):
    existing_user = db.query(User).filter(User.email==data.email).first()
    if existing_user:
        raise HTTPException(status_code=400,detail="User with this email already exists")
    new_user = User(name=data.name,email=data.email,password=hash_password(data.password))
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

#Code for signin the user
def signin_user(db:Session,data):
    user = db.query(User).filter(User.email==data.email).first()
    if not user or not verify_password(data.password, user.password):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )
    return user