# Auth API Endpoints

Endpoints for user registration, login, and profile retrieval. All operate on the `users` table.

## Related Database Table

- [Users table](../database-structure/users.md) — `POST /auth/signup` inserts into this table; `POST /auth/login` and `GET /auth/me` read from it.

---

## POST /auth/signup

Register a new user.

**Request body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

- `email` (string, required): Must contain `@`.
- `password` (string, required): Must be at least 8 characters.

**Response (201):**
```json
{
  "id": "uuid",
  "email": "user@example.com"
}
```

**Errors:**
- `400 Bad Request` — Invalid email/password format, password too short, email already exists, or signups are disabled (`ENABLE_SIGNUPS=false`).

---

## POST /auth/login

Authenticate and receive a JWT access token.

**Request body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "accessToken": "jwt-token-string",
  "user": {
    "id": "uuid",
    "email": "user@example.com"
  }
}
```

**Errors:**
- `401 Unauthorized` — Invalid email or password.
- `400 Bad Request` — Invalid email/password format.

---

## GET /auth/me

Get the currently authenticated user's profile. Requires a valid Bearer token.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200):**
```json
{
  "id": "uuid",
  "email": "user@example.com"
}
```

**Errors:**
- `401 Unauthorized` — Missing or invalid token, or user not found.

---

## Example Usage

```bash
# Sign up
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Log in
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Get current user (replace <token>)
curl -X GET http://localhost:3000/auth/me \
  -H "Authorization: Bearer <token>"
```