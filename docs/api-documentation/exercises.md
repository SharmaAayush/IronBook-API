# Exercises API Endpoints

Endpoints for listing and retrieving exercises. Operate on the `exercises` table and its related child tables.

## Related Database Tables

- [Exercises table](../database-structure/exercises.md) — the central table queried by both endpoints.
- [Exercise primary muscles](../database-structure/exercise-primary-muscles.md) — returned as `primaryMuscles` in the DTO.
- [Exercise secondary muscles](../database-structure/exercise-secondary-muscles.md) — returned as `secondaryMuscles` in the DTO.
- [Exercise instructions](../database-structure/exercise-instructions.md) — returned as `instructions` in the DTO.
- [Exercise images](../database-structure/exercise-images.md) — returned as `images` in the DTO.

---

## GET /exercises

List exercises with optional filtering and pagination.

**Query parameters:**

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `search` | string | — | Filter by exercise name (case-insensitive partial match) |
| `category` | string | — | Filter by category (exact match) |
| `level` | string | — | Filter by difficulty level (exact match) |
| `equipment` | string | — | Filter by equipment (exact match) |
| `force` | string | — | Filter by force type (exact match) |
| `mechanic` | string | — | Filter by mechanic type (exact match) |
| `primaryMuscles` | string | — | Comma-separated list of primary muscles |
| `secondaryMuscles` | string | — | Comma-separated list of secondary muscles |
| `page` | integer | `1` | Page number (min 1) |
| `perPage` | integer | `20` | Items per page (min 1, max 100) |

**Response (200):**
```json
{
  "items": [
    {
      "id": "Ab_Crunch_Machine",
      "name": "Ab Crunch Machine",
      "force": "pull",
      "level": "intermediate",
      "mechanic": "isolation",
      "equipment": "machine",
      "primaryMuscles": ["abdominals"],
      "secondaryMuscles": [],
      "instructions": ["Step 1", "Step 2"],
      "category": "strength",
      "images": ["Ab_Crunch_Machine/0.jpg"]
    }
  ],
  "meta": {
    "page": 1,
    "perPage": 20,
    "total": 1,
    "totalPages": 1
  }
}
```

---

## GET /exercises/:id

Get a single exercise by ID.

**URL parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | string | Exercise ID |

**Response (200):**
```json
{
  "id": "Ab_Crunch_Machine",
  "name": "Ab Crunch Machine",
  "force": "pull",
  "level": "intermediate",
  "mechanic": "isolation",
  "equipment": "machine",
  "primaryMuscles": ["abdominals"],
  "secondaryMuscles": [],
  "instructions": ["Step 1", "Step 2"],
  "category": "strength",
  "images": ["Ab_Crunch_Machine/0.jpg"]
}
```

**Errors:**
- `404 Not Found` — Exercise with the given ID does not exist.

---

## Example Usage

```bash
# List exercises
curl "http://localhost:3000/exercises?category=strength&page=1&perPage=10"

# Get a single exercise
curl http://localhost:3000/exercises/Ab_Crunch_Machine
```