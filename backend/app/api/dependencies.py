
import jwt

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.user import User
from app.core.security import decode_access_token


security = HTTPBearer(auto_error=False)


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
):

    unauthorized_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid or expired authentication token",
        headers={"WWW-Authenticate": "Bearer"}
    )

    # Check whether token exists
    if credentials is None:
        raise unauthorized_exception

    token = credentials.credentials

    try:

        # Decode JWT token
        payload = decode_access_token(token)

        # Extract user ID
        user_id = payload.get("sub")

        if user_id is None:
            raise unauthorized_exception

        # Find user in database
        user = db.query(User).filter(
            User.id == int(user_id)
        ).first()

        if user is None:
            raise unauthorized_exception

        return user

    except (jwt.InvalidTokenError, ValueError, TypeError):
        raise unauthorized_exception
