# Media API Endpoints

Endpoints for serving exercise image files.

## Related Database Tables

- [Exercise images table](../database-structure/exercise-images.md) — the `image` column stores the relative path served by this endpoint.

---

## GET /media/exercises/{*imagePath}

Serve an exercise image file from the `data/` directory.

**URL parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `imagePath` | string | Relative path to the image under `data/` (supports nested paths) |

**Response (200):** The image file with `Cache-Control: public, max-age=31536000, immutable`.

**Errors:**
- `400 Bad Request` — Invalid path or unsupported file type.
- `404 Not Found` — File does not exist or is not a regular file.

**Rate limit:** 60 requests per minute.

---

## Example Usage

```bash
# Get an exercise image
curl http://localhost:3000/media/exercises/Ab_Crunch_Machine/0.jpg -o image.jpg
```