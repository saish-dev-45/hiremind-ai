# HireMind AI - Project Overview

## 1. Project purpose

HireMind AI is an early-stage FastAPI recruitment platform. The repository currently contains a backend with a basic user model and signup/signin authentication. It does not yet include a frontend or the recruitment and AI features implied by the project name.

## 2. Repository structure

```text
C:\Hire-Mind-ai
|-- .gitignore
`-- backend
    |-- requirements.txt
    |-- .env
    |-- app
    |   |-- main.py
    |   |-- api
    |   |   `-- auth.py
    |   |-- core
    |   |   |-- config.py
    |   |   `-- security.py
    |   |-- db
    |   |   `-- database.py
    |   |-- models
    |   |   `-- user.py
    |   |-- routes
    |   |   `-- auth.py
    |   |-- schemas
    |   |   `-- user.py
    |   `-- services
    |       `-- auth_service.py
    `-- tests
        `-- test_main.py
```

## 3. File guide

### Application entry point

**`backend/app/main.py`**

- Creates the FastAPI application.
- Calls SQLAlchemy's `Base.metadata.create_all()` to create database tables.
- Registers the authentication router.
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

### Request and response schemas

**`backend/app/schemas/user.py`**

Contains Pydantic models:

- `SignupRequest`: name, email, and password.
- `SigninRequest`: email and password.
- `UserResponse`: user ID, name, and email. Password is intentionally excluded.

The model uses Pydantic `EmailStr` validation for email addresses.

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
4. Returns the matching user for successful authentication.

**`backend/app/core/security.py`**

Uses Passlib's Bcrypt context to:

- Hash passwords.
- Verify plain-text passwords against stored hashes.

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
- Basic application smoke test.

## 5. Missing or incomplete work

- JWT or session-based authentication is not implemented.
- Protected endpoint authorization is not implemented.
- Signin and service function parameter conventions should be made consistent and tested.
- No signup or signin service tests exist.
- No password reset or email verification exists.
- No refresh/logout or token-revocation flow exists.
- No user profile or account-management endpoints exist.
- No job, candidate, resume, interview, scoring, or AI matching modules exist.
- No frontend application exists.
- The repository contains an empty `app/api/auth.py` while the active route is in `app/routes/auth.py`.
- There is no complete test suite covering authentication, database behavior, or deployment.

## 6. Recommended next steps

1. Fix and standardize the authentication service signatures.
2. Add focused tests for signup and signin.
3. Configure a test database so tests do not depend on local application configuration.
4. Replace or modernize deprecated Pydantic configuration.
5. Add JWT access tokens or another explicit authentication strategy.
6. Add protected authorization dependencies.
7. Establish clear separation between API routing and service logic.
8. Add candidate, recruiter, job, and interview modules.
9. Add a frontend application.

## 7. Git status

The repository is currently on `main`, has no tracked local changes from the repository's existing state, and has recent history focused on initializing the backend and adjusting tests and CI configuration.
