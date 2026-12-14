# `exercises` Table

Stores exercise records.

## Columns

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| `id` | `varchar` | NO | Primary key |
| `name` | `varchar` | NO | Exercise name |
| `force` | `varchar` | YES | Force type (e.g. "pull", "push") |
| `level` | `varchar` | NO | Difficulty level (e.g. "beginner", "intermediate") |
| `mechanic` | `varchar` | YES | Mechanic type (e.g. "isolation", "compound") |
| `equipment` | `varchar` | YES | Equipment required |
| `category` | `varchar` | NO | Exercise category (e.g. "strength", "cardio") |

## Indexes/Constraints

- Primary key: `id`

## Entity

Defined in [src/database/entities/exercise.entity.ts](../../../../src/database/entities/exercise.entity.ts).

## Migration

Created by `1796238472658-CreateExercisesSchema.ts` in `src/database/migrations/`.

## Connections

- Parent table for `exercise_primary_muscles`, `exercise_secondary_muscles`, `exercise_instructions`, and `exercise_images` — all reference `exercises.id` via their `exerciseId` column.
- No foreign key to `users`; ownership is application-level only.

## Related Tables

- [exercise-primary-muscles](./exercise-primary-muscles.md)
- [exercise-secondary-muscles](./exercise-secondary-muscles.md)
- [exercise-instructions](./exercise-instructions.md)
- [exercise-images](./exercise-images.md)

## Related API Documentation

- [Exercises API endpoints](../api-documentation/exercises.md) — `GET /exercises` and `GET /exercises/:id` operate on this table and its related child tables.