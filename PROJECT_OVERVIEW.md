# HireMind AI - Project Overview

## 1. Project purpose

HireMind AI is an early-stage recruitment platform built with a FastAPI backend and a React frontend. The application currently provides user signup, signin, JWT authentication, and a protected profile view. Recruitment and AI features have not yet been implemented.

## 2. Repository structure

```text
C:\Hire-Mind-ai
|-- .gitignore
|-- PROJECT_OVERVIEW.md
|-- backend
|   |-- requirements.txt
|   |-- .env
|   |-- app
|   |   |-- main.py
|   |   |-- api
|   |   |   |-- auth.py
|   |   |   `-- dependencies.py
|   |   |-- core
|   |   |   |-- config.py
|   |   |   `-- security.py
|   |   |-- db
|   |   |   `-- database.py
|   |   |-- models
|   |   |   `-- user.py
|   |   |-- routes
|   |   |   `-- auth.py
|   |   |-- schemas
|   |   |   |-- token.py
|   |   |   `-- user.py
|   |   `-- services
|   |       `-- auth_service.py
|   `-- tests
|       `-- test_main.py
`-- frontend
    |-- package.json
    |-- package-lock.json
    |-- .env
    |-- index.html
    |-- eslint.config.js
    `-- src
        |-- main.jsx
        |-- App.jsx
        |-- App.css
        `-- index.css
```

## 3. File guide

### Application entry point

**`backend/app/main.py`**

- Creates the FastAPI application.
- Calls SQLAlchemy's `Base.metadata.create_all()` to create database tables.
- Registers the authentication router.
- Allows browser requests from the Vite development servers on ports `5173`.
- Defines `GET /`, which returns:

```json
{"message": "Welcome to HireMind AI API"}
```

- Provides FastAPI's interactive API documentation through `/docs`.

### Authentication route

**`backend/app/routes/auth.py`**

Defines:

- `POST /auth/signup`
- `POST /auth/signin`

The route module obtains a SQLAlchemy database session and passes request data to the authentication service.

**`backend/app/api/auth.py`**

This file is currently empty. Authentication routing is implemented in `backend/app/routes/auth.py`.

**`backend/app/api/dependencies.py`**

Reads the Bearer token from the `Authorization` header and loads the current user from the database for the protected profile endpoint.

### Request and response schemas

**`backend/app/schemas/user.py`**

Contains Pydantic models:

- `SignupRequest`: name, email, and password.
- `SigninRequest`: email and password.
- `UserResponse`: user ID, name, and email. Password is intentionally excluded.

The model uses Pydantic `EmailStr` validation for email addresses.

**`backend/app/schemas/token.py`**

Defines the signin response containing `access_token` and `token_type`.

### Database model

**`backend/app/models/user.py`**

Defines the SQLAlchemy `User` model and `users` table:

- `id`: integer primary key.
- `name`: required string, maximum 100 characters.
- `email`: required, unique, indexed string, maximum 150 characters.
- `password`: required string, maximum 255 characters. It stores a password hash, not a plain-text password.

### Database setup

**`backend/app/db/database.py`**

- Creates the SQLAlchemy engine.
- Creates `SessionLocal`, the database session factory.
- Defines the SQLAlchemy declarative `Base`.
- Provides `get_db()`, which creates a session for a request and closes it afterward.

**`backend/app/core/config.py`**

- Loads `.env` using `python-dotenv`.
- Reads `DATABASE_URL` for database connection configuration.

### Authentication logic

**`backend/app/services/auth_service.py`**

Signup logic:

1. Queries for an existing account with the supplied email.
2. Returns HTTP 400 if the email is already registered.
3. Hashes the password.
4. Creates and saves the user.
5. Returns the new user.

Signin logic:

1. Queries for the supplied email.
2. Verifies the supplied password against the stored hash.
3. Returns HTTP 401 for an invalid email or password.
4. Creates a JWT access token containing the user ID.
5. Returns the token and bearer token type for successful authentication.

The successful signin response contains:

```json
{
  "access_token": "<jwt-token>",
  "token_type": "bearer"
}
```

**`backend/app/core/security.py`**

Uses Passlib's Bcrypt context to:

- Hash passwords.
- Verify plain-text passwords against stored hashes.

It also creates and verifies JWT access tokens using `JWT_SECRET_KEY` and the HS256 algorithm.

### Frontend

**`frontend/src/App.jsx`**

Provides signup and signin forms, API error notices, JWT storage, automatic profile loading, a profile view, and sign-out behavior.

The frontend password field has no minimum-length restriction.

**`frontend/src/App.css`**

Contains the responsive authentication and profile interface styling.

**`frontend/src/index.css`**

Contains global page and font defaults.

**`frontend/.env`**

Defines the API URL:

```text
VITE_API_URL=http://127.0.0.1:8000
```

### Dependencies

**`backend/requirements.txt`**

The project uses:

- FastAPI and Uvicorn.
- SQLAlchemy.
- PostgreSQL drivers.
- Pydantic and email validation.
- Passlib and Bcrypt.
- Python Dotenv.
- pytest and HTTPX.
- PyJWT with cryptography support.

### Frontend dependencies

**`frontend/package.json`**

The React frontend uses:

- React and React DOM.
- Vite 5.
- ESLint and React hooks lint plugins.

### Tests

**`backend/tests/test_main.py`**

Contains one test using FastAPI's `TestClient`. It verifies that `GET /` returns HTTP 200 and the expected welcome message.

The test suite currently passes:

```text
1 passed
```

Two dependency deprecation warnings are reported.

## 4. Implemented progress

- FastAPI application structure.
- SQLAlchemy database integration.
- PostgreSQL database configuration.
- User database model.
- Pydantic request/response validation.
- Bcrypt password hashing.
- Signup endpoint.
- Duplicate-email validation.
- Signin endpoint.
- Invalid-login handling.
- JWT access-token generation.
- Protected `/auth/me` profile endpoint.
- React signup and signin interface.
- React profile/dashboard view.
- JWT persistence in browser local storage.
- CORS support for the local Vite origin.
- Basic application smoke test.
- Frontend production build and lint setup.

## 5. Missing or incomplete work

- No signup or signin service tests exist.
- No password reset or email verification exists.
- No refresh/logout or token-revocation flow exists.
- No job, candidate, resume, interview, scoring, or AI matching modules exist.
- The repository contains an empty `app/api/auth.py` while the active route is in `app/routes/auth.py`.
- There is no complete test suite covering authentication, database behavior, or deployment.

## 6. Recommended next steps

1. Fix and standardize the authentication service signatures.
2. Add focused tests for signup and signin.
3. Configure a test database so tests do not depend on local application configuration.
4. Replace or modernize deprecated Pydantic configuration.
5. Establish clear separation between API routing and service logic.
6. Add candidate, recruiter, job, and interview modules.
7. Connect recruitment features to the React interface.

## 8. Running locally

Start the FastAPI backend:

```powershell
cd C:\Hire-Mind-ai\backend
.\venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Start the React frontend:

```powershell
cd C:\Hire-Mind-ai\frontend
npm run dev -- --host 127.0.0.1
```

Open `http://127.0.0.1:5173`. The backend is available at `http://127.0.0.1:8000`.

## 7. Git status

The repository is currently on `main`, has no tracked local changes from the repository's existing state, and has recent history focused on initializing the backend and adjusting tests and CI configuration.
