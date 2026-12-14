# `exercise_primary_muscles` Table

Primary muscles targeted by each exercise. Composite primary key on `(exerciseId, muscle)`.

## Columns

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| `exerciseId` | `varchar` | NO | FK → `exercises.id` |
| `muscle` | `varchar` | NO | Primary muscle name |

## Indexes/Constraints

- Primary key: `(exerciseId, muscle)`

## Entity

Defined in [src/database/entities/exercise-primary-muscle.entity.ts](../../../../src/database/entities/exercise-primary-muscle.entity.ts).

## Migration

Created by `1796238472658-CreateExercisesSchema.ts` in `src/database/migrations/`.

## Connections

- Child of `exercises` — `exerciseId` references `exercises.id`.
- One exercise can have many primary muscles.

## Related Tables

- [exercises](./exercises.md)

## Related API Documentation

- [Exercises API endpoints](../api-documentation/exercises.md) — primary muscles are returned as part of the exercise DTO in `GET /exercises` and `GET /exercises/:id`.