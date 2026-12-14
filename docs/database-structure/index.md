# Database Structure

This document describes the database tables in the IronBook-API project and how they are connected.

## Overview

The application uses **TypeORM** with **PostgreSQL** in production and **SQLite** (better-sqlite3) in tests. Migrations are managed via TypeORM CLI and stored in `src/database/migrations/`.

## Entity Relationship Diagram

```mermaid
erDiagram
    exercises ||--o{ exercise_primary_muscles : "has"
    exercises ||--o{ exercise_secondary_muscles : "has"
    exercises ||--o{ exercise_instructions : "has"
    exercises ||--o{ exercise_images : "has"
```

## Tables

| Table | Document |
|-------|----------|
| `users` | [users](./users.md) |
| `exercises` | [exercises](./exercises.md) |
| `exercise_primary_muscles` | [exercise-primary-muscles](./exercise-primary-muscles.md) |
| `exercise_secondary_muscles` | [exercise-secondary-muscles](./exercise-secondary-muscles.md) |
| `exercise_instructions` | [exercise-instructions](./exercise-instructions.md) |
| `exercise_images` | [exercise-images](./exercise-images.md) |

## Connections

- `exercises` is the central table. All other exercise-related tables (`exercise_primary_muscles`, `exercise_secondary_muscles`, `exercise_instructions`, `exercise_images`) reference `exercises.id` via their `exerciseId` column.
- `users` is standalone — there is no foreign key relationship between `users` and `exercises` in the schema (ownership is tracked at the application level, not the database level).
- All child tables use composite primary keys that include `exerciseId`, ensuring one-to-many relationships from `exercises`.

## Migrations

| Migration File | Description |
|----------------|-------------|
| `1796238472658-CreateExercisesSchema.ts` | Creates `exercises` and all related child tables |
| `1796754771694-CreateUsersTable.ts` | Creates the `users` table |

Migrations are run with `pnpm run migration:run` and generated with `pnpm run migration:generate`.

## Data Source

The TypeORM `DataSource` is defined in `src/data-source.ts` and the NestJS module wiring is in `src/database/database.module.ts`. Production uses PostgreSQL; tests use an in-memory SQLite database.

## Related API Documentation

- [Auth API endpoints](../api-documentation/auth.md) — operate on the `users` table.
- [Exercises API endpoints](../api-documentation/exercises.md) — operate on the `exercises` table and its related child tables.