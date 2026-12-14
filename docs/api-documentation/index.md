# API Documentation

This document describes all HTTP endpoints in the IronBook-API, how to call them, and what they return.

## Base URL

- Development: `http://localhost:3000`
- Port is configurable via the `PORT` environment variable (default `3000`).

## Authentication

Several endpoints require a JWT Bearer token. Obtain one via `POST /auth/login` and include it in the `Authorization` header:

```
Authorization: Bearer <access_token>
```

## Endpoints by Resource

| Resource | Document |
|----------|----------|
| Auth | [auth](./auth.md) |
| Exercises | [exercises](./exercises.md) |
| Media | [media](./media.md) |
| Root | [root](./root.md) |

## Rate Limiting

The API applies global rate limits via `@nestjs/throttler`:

| Tier | TTL | Limit |
|------|-----|-------|
| short | 1 second | 3 requests |
| medium | 10 seconds | 20 requests |
| long | 60 seconds | 100 requests |

The media endpoint has an additional limit of 60 requests per minute.

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | HTTP server port | `3000` |
| `DB_HOST` | PostgreSQL host | `localhost` |
| `DB_PORT` | PostgreSQL port | `5432` |
| `DB_USERNAME` | PostgreSQL username | — |
| `DB_PASSWORD` | PostgreSQL password | — |
| `DB_DATABASE` | PostgreSQL database name | — |
| `DB_DIALECT` | Database dialect (`postgres` or `sqlite`) | `postgres` |
| `TEST_DB_DATABASE` | Test database path | `:memory:` |
| `JWT_SECRET` | Secret for signing JWT tokens | — |
| `JWT_EXPIRES_IN` | JWT expiration time | `7d` |
| `ENABLE_SIGNUPS` | Whether new user registration is allowed | `true` |

## Error Response Format

All error responses use NestJS's default format:

```json
{
  "message": "Error description",
  "error": "Bad Request / Unauthorized / Not Found",
  "statusCode": 400
}
```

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

# List exercises
curl "http://localhost:3000/exercises?category=strength&page=1&perPage=10"

# Get a single exercise
curl http://localhost:3000/exercises/Ab_Crunch_Machine

# Get an exercise image
curl http://localhost:3000/media/exercises/Ab_Crunch_Machine/0.jpg -o image.jpg
```

## Related Database Documentation

- [Users table](../database-structure/users.md) — used by the auth endpoints.
- [Exercises table](../database-structure/exercises.md) — used by the exercises endpoints.
- [Exercise images table](../database-structure/exercise-images.md) — used by the media endpoint.