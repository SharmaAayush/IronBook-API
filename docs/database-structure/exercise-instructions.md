# `exercise_instructions` Table

Step-by-step instructions for each exercise. Composite primary key on `(exerciseId, order)`.

## Columns

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| `exerciseId` | `varchar` | NO | FK → `exercises.id` |
| `order` | `integer` | NO | Instruction sequence number |
| `instruction` | `varchar` | NO | Instruction text |

## Indexes/Constraints

- Primary key: `(exerciseId, order)`

## Entity

Defined in [src/database/entities/exercise-instruction.entity.ts](../../../../src/database/entities/exercise-instruction.entity.ts).

## Migration

Created by `1796238472658-CreateExercisesSchema.ts` in `src/database/migrations/`.

## Connections

- Child of `exercises` — `exerciseId` references `exercises.id`.
- Instructions are ordered by the `order` column.

## Related Tables

- [exercises](./exercises.md)

## Related API Documentation

- [Exercises API endpoints](../api-documentation/exercises.md) — instructions are returned as part of the exercise DTO in `GET /exercises` and `GET /exercises/:id`.