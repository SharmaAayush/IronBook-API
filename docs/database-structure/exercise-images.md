# `exercise_images` Table

Image URLs for each exercise. Composite primary key on `(exerciseId, order)`.

## Columns

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| `exerciseId` | `varchar` | NO | FK → `exercises.id` |
| `order` | `integer` | NO | Image sequence number |
| `image` | `varchar` | NO | Image path/URL |

## Indexes/Constraints

- Primary key: `(exerciseId, order)`

## Entity

Defined in [src/database/entities/exercise-image.entity.ts](../../../../src/database/entities/exercise-image.entity.ts).

## Migration

Created by `1796238472658-CreateExercisesSchema.ts` in `src/database/migrations/`.

## Connections

- Child of `exercises` — `exerciseId` references `exercises.id`.
- Images are ordered by the `order` column and served via the media endpoint.

## Related Tables

- [exercises](./exercises.md)

## Related API Documentation

- [Media API endpoints](../api-documentation/media.md) — `GET /media/exercises/{*imagePath}` serves the image files referenced in this table.
- [Exercises API endpoints](../api-documentation/exercises.md) — image paths are returned as part of the exercise DTO in `GET /exercises` and `GET /exercises/:id`.