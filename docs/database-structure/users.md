# `users` Table

Stores registered application users.

## Columns

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| `id` | `varchar` | NO | Primary key (UUID) |
| `email` | `varchar` | NO | Unique email address |
| `password` | `varchar` | NO | Bcrypt-hashed password |
| `createdAt` | `timestamp` | NO | Record creation timestamp (default `now()`) |

## Indexes/Constraints

- Primary key: `id`
- Unique: `email`

## Entity

Defined in [src/database/entities/user.entity.ts](../../../../src/database/entities/user.entity.ts).

## Migration

Created by `1796754771694-CreateUsersTable.ts` in `src/database/migrations/`.

## Connections

- Standalone table — no foreign key relationships to other tables.
- Ownership of exercises by users is tracked at the application level, not via a database foreign key.

## Related API Documentation

- [Auth API endpoints](../api-documentation/auth.md) — `POST /auth/signup`, `POST /auth/login`, and `GET /auth/me` all operate on the `users` table.