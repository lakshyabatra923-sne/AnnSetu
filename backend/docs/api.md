# Demeter's Granary Backend API

## Base URL

```text
http://localhost:5000
```

*(Configurable via the `PORT` environment variable; defaults to `3000` if `PORT` is unset.)*

## Authentication

1. Register a `KITCHEN` or `NGO` account at `POST /api/auth/register` (`ADMIN` accounts are created manually in Supabase).
2. Log in at `POST /api/auth/login` with your email and password to receive an `access_token`.
3. Send the header on every protected route:

```text
Authorization: Bearer <access_token>
```

The `auth` middleware verifies the JWT with Supabase and loads the matching row from `profiles` into `req.user`.

## Listing Lifecycle

- `AVAILABLE`: Initial status when a `KITCHEN` creates a listing (`checklist_confirmed: true`, `safe_until` in the future).
- `CLAIMED`: Transitioned atomically from `AVAILABLE` (only while `safe_until > now()`) when an `NGO` calls `POST /api/listings/:id/claim`. Sets `claimed_by` and `claimed_at`.
- `COLLECTED`: Transitioned atomically from `CLAIMED` (only by the claiming `NGO`) when the `NGO` calls `PATCH /api/listings/:id/collect`. Sets `collected_at`.
- `EXPIRED`: Set automatically by the `expire-listings` `pg_cron` job for `AVAILABLE` listings where `safe_until < now()`.

## Role Permissions

| Capability | KITCHEN | NGO | ADMIN |
| --- | :---: | :---: | :---: |
| Self-register (`POST /api/auth/register`) | Yes | Yes | No |
| Login & view own profile (`/api/auth/login`, `/api/auth/me`) | Yes | Yes | Yes |
| Create listing (`POST /api/listings`) | Yes | No | No |
| View own kitchen listings (`GET /api/kitchen/listings`) | Yes | No | No |
| Browse available listings (`GET /api/listings`) | No | Yes | Yes (any `?status=`) |
| View listing by ID (`GET /api/listings/:id`) | Own only | Yes | Yes |
| Claim & collect listings (`POST /:id/claim`, `PATCH /:id/collect`) | No | Yes | No |
| View own claimed listings (`GET /api/ngo/claims`) | No | Yes | No |
| Read & mark own notifications (`GET`, `PATCH` `/api/notifications/*`) | Yes | Yes | Yes |
| View role-scoped impact metrics (`GET /api/impact`) | Yes (own) | Yes (own claims) | Yes (platform) |
| View all platform listings (`GET /api/admin/listings`) | No | No | Yes |

---

## Health

### `GET /health`

- **Roles:** Public (no auth required)
- **Parameters:** None
- **Example Response (`200 OK`):**

```json
{
  "status": "ok"
}
```

- **Possible Error Codes:** None defined (returns `500` on unexpected server error).

---

## Authentication (`/api/auth`)

### `POST /api/auth/register`

Creates a Supabase Auth user (`email_confirm: true`) and a corresponding row in `profiles`.

- **Roles:** Public (self-registration restricted to `KITCHEN` or `NGO`)
- **Request Body (JSON):**

| Field | Type | Required | Constraints |
| --- | --- | --- | --- |
| `email` | `string` | Yes | Valid email address (trimmed) |
| `password` | `string` | Yes | Minimum 8 characters |
| `name` | `string` | Yes | Non-empty string (trimmed) |
| `role` | `string` | Yes | `"KITCHEN"` or `"NGO"` |
| `address` | `string` | No | Non-empty string (trimmed) |
| `lat` | `number` | No | `-90` to `90` |
| `lng` | `number` | No | `-180` to `180` |
| `capacity` | `integer` | No | `>= 0`; allowed only when `role` is `"NGO"` (defaults to `0`) |

- **Example Response (`201 Created`):**

```json
{
  "profile": {
    "id": "d3a88bf3-b833-434e-8c18-339b3815ac82",
    "name": "Helping Hands",
    "role": "NGO",
    "address": "123 Main St",
    "lat": 28.6139,
    "lng": 77.209,
    "capacity": 100,
    "total_claims": 0,
    "successful_pickups": 0,
    "created_at": "2026-12-03T10:01:13.811903+00:00"
  }
}
```

- **Possible Error Codes:**
  - `400`: Invalid JSON or Zod validation failure (e.g., short password, `role: "ADMIN"`, or `capacity` provided for `"KITCHEN"`). Validation errors return `{ "error": "...", "errors": [...] }`.
  - `422` (or Supabase Auth `4xx` status): Email already registered or rejected by Supabase Auth.
  - `500`: Profile insert failed (auth user is rolled back via `deleteUser`).

---

### `POST /api/auth/login`

Signs in using Supabase `signInWithPassword` and returns the JWT access token and profile.

- **Roles:** Public
- **Request Body (JSON):**

| Field | Type | Required | Constraints |
| --- | --- | --- | --- |
| `email` | `string` | Yes | Valid email address (trimmed) |
| `password` | `string` | Yes | Non-empty string |

- **Example Response (`200 OK`):**

```json
{
  "access_token": "eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCJ9...",
  "profile": {
    "id": "1a5326f3-b919-4d84-8321-aa3470946a52",
    "name": "Central Mess",
    "role": "KITCHEN",
    "address": "Campus Block A",
    "lat": 28.6145,
    "lng": 77.21,
    "capacity": 0,
    "total_claims": 0,
    "successful_pickups": 0,
    "created_at": "2026-12-03T10:01:11.386941+00:00"
  }
}
```

- **Possible Error Codes:**
  - `400`: Zod validation failure on `email` or `password`.
  - `401`: Invalid email or password.
  - `403`: Auth user exists, but no row was found in `profiles`.

---

### `GET /api/auth/me`

Returns the authenticated user's profile (`req.user`).

- **Roles:** `KITCHEN`, `NGO`, `ADMIN` (uses `auth` middleware only)
- **Parameters:** None
- **Example Response (`200 OK`):**

```json
{
  "id": "1a5326f3-b919-4d84-8321-aa3470946a52",
  "name": "Central Mess",
  "role": "KITCHEN",
  "address": "Campus Block A",
  "lat": 28.6145,
  "lng": 77.21,
  "capacity": 0,
  "total_claims": 0,
  "successful_pickups": 0,
  "created_at": "2026-12-03T10:01:11.386941+00:00"
}
```

- **Possible Error Codes:**
  - `401`: Missing, malformed, invalid, or expired `Bearer` token.
  - `403`: Authenticated Supabase user has no row in `profiles`.

---

## Listings (`/api/listings`, `/api/kitchen`, `/api/ngo`)

### `POST /api/listings`

Creates a new surplus food listing owned by the authenticated kitchen (`kitchen_id = req.user.id`) and sends a bulk notification to all `NGO` profiles.

- **Roles:** `KITCHEN`
- **Request Body (JSON):**

| Field | Type | Required | Constraints |
| --- | --- | --- | --- |
| `food_type` | `string` | Yes | Non-empty string (trimmed) |
| `quantity` | `integer` | Yes | Positive integer (`> 0`) |
| `cooked_at` | `string` | No | ISO 8601 datetime with timezone offset (defaults to now) |
| `safe_until` | `string` | Yes | ISO 8601 datetime with timezone offset; must be in the future and after `cooked_at` |
| `pickup_location` | `string` | Yes | Non-empty string (trimmed) |
| `lat` | `number` | No | `-90` to `90` |
| `lng` | `number` | No | `-180` to `180` |
| `details` | `string` | No | String (trimmed) |
| `checklist_confirmed` | `boolean` | Yes | Must be `true` |

- **Example Response (`201 Created`):**

```json
{
  "listing": {
    "id": "7d33a195-5690-4c8e-9a44-47ecea19a83e",
    "kitchen_id": "d3e7e8e9-fd64-4761-b69e-4c4e019e4fa7",
    "food_type": "Veg biryani",
    "quantity": 50,
    "cooked_at": "2026-12-03T10:23:57.503+00:00",
    "safe_until": "2026-12-03T14:23:56.582+00:00",
    "pickup_location": "Mess Block A",
    "lat": null,
    "lng": null,
    "details": "Packed in steel containers",
    "checklist_confirmed": true,
    "status": "AVAILABLE",
    "claimed_by": null,
    "claimed_at": null,
    "collected_at": null,
    "created_at": "2026-12-03T10:24:52.573018+00:00"
  }
}
```

- **Possible Error Codes:**
  - `400`: Zod validation failure (e.g., `checklist_confirmed` not `true`, `quantity <= 0`, `safe_until` not in the future or not after `cooked_at`).
  - `401`: Missing or invalid `Bearer` token.
  - `403`: Missing profile or caller role is not `KITCHEN`.

---

### `GET /api/listings`

Lists surplus food ordered by `safe_until` ascending, including joined kitchen `name` and `address`. Defaults to `status = 'AVAILABLE'` and `safe_until > now()`.

- **Roles:** `NGO`, `ADMIN`
- **Query Parameters:**

| Parameter | Type | Required | Constraints |
| --- | --- | --- | --- |
| `status` | `string` | No | `"AVAILABLE"`, `"CLAIMED"`, `"COLLECTED"`, `"EXPIRED"`, or `"ALL"` (non-`AVAILABLE` values require `ADMIN`) |

- **Example Response (`200 OK`):**

```json
{
  "listings": [
    {
      "id": "7d33a195-5690-4c8e-9a44-47ecea19a83e",
      "kitchen_id": "d3e7e8e9-fd64-4761-b69e-4c4e019e4fa7",
      "food_type": "Veg biryani",
      "quantity": 50,
      "cooked_at": "2026-12-03T10:23:57.503+00:00",
      "safe_until": "2026-12-03T14:23:56.582+00:00",
      "pickup_location": "Mess Block A",
      "lat": null,
      "lng": null,
      "details": "Packed in steel containers",
      "checklist_confirmed": true,
      "status": "AVAILABLE",
      "claimed_by": null,
      "claimed_at": null,
      "collected_at": null,
      "created_at": "2026-12-03T10:24:52.573018+00:00",
      "kitchen": {
        "name": "Central Mess",
        "address": "Campus Block A"
      }
    }
  ]
}
```

- **Possible Error Codes:**
  - `400`: Invalid `?status=` value.
  - `401`: Missing or invalid `Bearer` token.
  - `403`: Missing profile, caller is `KITCHEN`, or an `NGO` passed `?status=` other than `AVAILABLE`.

---

### `GET /api/listings/:id`

Returns a single listing with joined kitchen `name` and `address`.

- **Roles:** `NGO`, `ADMIN`, or the `KITCHEN` that owns the listing
- **Path Parameters:**

| Parameter | Type | Required | Constraints |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Valid UUID |

- **Example Response (`200 OK`):**

```json
{
  "listing": {
    "id": "7d33a195-5690-4c8e-9a44-47ecea19a83e",
    "kitchen_id": "d3e7e8e9-fd64-4761-b69e-4c4e019e4fa7",
    "food_type": "Veg biryani",
    "quantity": 50,
    "cooked_at": "2026-12-03T10:23:57.503+00:00",
    "safe_until": "2026-12-03T14:23:56.582+00:00",
    "pickup_location": "Mess Block A",
    "lat": null,
    "lng": null,
    "details": "Packed in steel containers",
    "checklist_confirmed": true,
    "status": "AVAILABLE",
    "claimed_by": null,
    "claimed_at": null,
    "collected_at": null,
    "created_at": "2026-12-03T10:24:52.573018+00:00",
    "kitchen": {
      "name": "Central Mess",
      "address": "Campus Block A"
    }
  }
}
```

- **Possible Error Codes:**
  - `400`: `:id` is not a valid UUID.
  - `401`: Missing or invalid `Bearer` token.
  - `403`: Missing profile, or caller is a `KITCHEN` that does not own the listing (`listing.kitchen_id !== req.user.id`).
  - `404`: Listing not found.

---

### `GET /api/kitchen/listings`

Returns all listings created by the authenticated kitchen, ordered newest first (`created_at` descending).

- **Roles:** `KITCHEN`
- **Parameters:** None
- **Example Response (`200 OK`):**

```json
{
  "listings": [
    {
      "id": "7d33a195-5690-4c8e-9a44-47ecea19a83e",
      "kitchen_id": "d3e7e8e9-fd64-4761-b69e-4c4e019e4fa7",
      "food_type": "Veg biryani",
      "quantity": 50,
      "cooked_at": "2026-12-03T10:23:57.503+00:00",
      "safe_until": "2026-12-03T14:23:56.582+00:00",
      "pickup_location": "Mess Block A",
      "lat": null,
      "lng": null,
      "details": "Packed in steel containers",
      "checklist_confirmed": true,
      "status": "AVAILABLE",
      "claimed_by": null,
      "claimed_at": null,
      "collected_at": null,
      "created_at": "2026-12-03T10:24:52.573018+00:00"
    }
  ]
}
```

- **Possible Error Codes:**
  - `401`: Missing or invalid `Bearer` token.
  - `403`: Missing profile or caller role is not `KITCHEN`.

---

### `POST /api/listings/:id/claim`

Atomically claims an `AVAILABLE` unexpired listing via the `claim_listing` Postgres RPC, increments `profiles.total_claims`, and notifies the kitchen.

- **Roles:** `NGO`
- **Path Parameters:**

| Parameter | Type | Required | Constraints |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Valid UUID |

- **Example Response (`200 OK`):**

```json
{
  "listing": {
    "id": "7d33a195-5690-4c8e-9a44-47ecea19a83e",
    "kitchen_id": "d3e7e8e9-fd64-4761-b69e-4c4e019e4fa7",
    "food_type": "Veg biryani",
    "quantity": 50,
    "cooked_at": "2026-12-03T10:23:57.503+00:00",
    "safe_until": "2026-12-03T14:23:56.582+00:00",
    "pickup_location": "Mess Block A",
    "lat": null,
    "lng": null,
    "details": "Packed in steel containers",
    "checklist_confirmed": true,
    "status": "CLAIMED",
    "claimed_by": "ca208dc4-c672-48b5-a322-e50b64fc5794",
    "claimed_at": "2026-12-03T10:24:56.357007+00:00",
    "collected_at": null,
    "created_at": "2026-12-03T10:24:52.573018+00:00",
    "kitchen": {
      "name": "Central Mess",
      "address": "Campus Block A"
    }
  }
}
```

- **Possible Error Codes:**
  - `400`: `:id` is not a valid UUID.
  - `401`: Missing or invalid `Bearer` token.
  - `403`: Missing profile or caller role is not `NGO`.
  - `409`: Listing does not exist, is no longer `AVAILABLE`, or `safe_until <= now()` (`{ "error": "Already claimed or expired" }`).

---

### `PATCH /api/listings/:id/collect`

Atomically marks a `CLAIMED` listing as `COLLECTED` via the `collect_listing` Postgres RPC and increments `profiles.successful_pickups`.

- **Roles:** `NGO`
- **Path Parameters:**

| Parameter | Type | Required | Constraints |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Valid UUID |

- **Example Response (`200 OK`):**

```json
{
  "listing": {
    "id": "7d33a195-5690-4c8e-9a44-47ecea19a83e",
    "kitchen_id": "d3e7e8e9-fd64-4761-b69e-4c4e019e4fa7",
    "food_type": "Veg biryani",
    "quantity": 50,
    "cooked_at": "2026-12-03T10:23:57.503+00:00",
    "safe_until": "2026-12-03T14:23:56.582+00:00",
    "pickup_location": "Mess Block A",
    "lat": null,
    "lng": null,
    "details": "Packed in steel containers",
    "checklist_confirmed": true,
    "status": "COLLECTED",
    "claimed_by": "ca208dc4-c672-48b5-a322-e50b64fc5794",
    "claimed_at": "2026-12-03T10:24:56.357007+00:00",
    "collected_at": "2026-12-03T10:24:58.493626+00:00",
    "created_at": "2026-12-03T10:24:52.573018+00:00",
    "kitchen": {
      "name": "Central Mess",
      "address": "Campus Block A"
    }
  }
}
```

- **Possible Error Codes:**
  - `400`: `:id` is not a valid UUID.
  - `401`: Missing or invalid `Bearer` token.
  - `403`: Missing profile, caller role is not `NGO`, or listing is not in `CLAIMED` state / not claimed by this NGO (`{ "error": "Not your claim or not in CLAIMED state" }`).

---

### `GET /api/ngo/claims`

Returns all listings claimed by the authenticated NGO (`claimed_by = req.user.id`), ordered newest first (`claimed_at` descending), with kitchen `name` and `address`.

- **Roles:** `NGO`
- **Parameters:** None
- **Example Response (`200 OK`):**

```json
{
  "listings": [
    {
      "id": "7d33a195-5690-4c8e-9a44-47ecea19a83e",
      "kitchen_id": "d3e7e8e9-fd64-4761-b69e-4c4e019e4fa7",
      "food_type": "Veg biryani",
      "quantity": 50,
      "cooked_at": "2026-12-03T10:23:57.503+00:00",
      "safe_until": "2026-12-03T14:23:56.582+00:00",
      "pickup_location": "Mess Block A",
      "lat": null,
      "lng": null,
      "details": "Packed in steel containers",
      "checklist_confirmed": true,
      "status": "COLLECTED",
      "claimed_by": "ca208dc4-c672-48b5-a322-e50b64fc5794",
      "claimed_at": "2026-12-03T10:24:56.357007+00:00",
      "collected_at": "2026-12-03T10:24:58.493626+00:00",
      "created_at": "2026-12-03T10:24:52.573018+00:00",
      "kitchen": {
        "name": "Central Mess",
        "address": "Campus Block A"
      }
    }
  ]
}
```

- **Possible Error Codes:**
  - `401`: Missing or invalid `Bearer` token.
  - `403`: Missing profile or caller role is not `NGO`.

---

## Notifications (`/api/notifications`)

### `GET /api/notifications`

Returns up to 50 notifications belonging to the authenticated user, ordered newest first (`created_at` descending).

- **Roles:** `KITCHEN`, `NGO`, `ADMIN`
- **Query Parameters:**

| Parameter | Type | Required | Constraints |
| --- | --- | --- | --- |
| `unread` | `string` | No | `"true"` (returns `is_read = false`) or `"false"` (returns `is_read = true`) |

- **Example Response (`200 OK`):**

```json
{
  "notifications": [
    {
      "id": "e41f57c2-4d35-4452-9115-8b9f9cf910ab",
      "user_id": "ca208dc4-c672-48b5-a322-e50b64fc5794",
      "listing_id": "7d33a195-5690-4c8e-9a44-47ecea19a83e",
      "message": "New surplus food: 50 x Veg biryani at Mess Block A, pick up before 2026-12-03T14:23:56.582+00:00",
      "is_read": false,
      "created_at": "2026-12-03T10:24:52.912000+00:00"
    }
  ]
}
```

- **Possible Error Codes:**
  - `400`: Invalid `?unread=` value (must be `"true"` or `"false"` if provided).
  - `401`: Missing or invalid `Bearer` token.
  - `403`: Missing profile or disallowed role.

---

### `PATCH /api/notifications/read-all`

Marks all unread notifications (`is_read = false`) belonging to the authenticated user as read.

- **Roles:** `KITCHEN`, `NGO`, `ADMIN`
- **Parameters:** None
- **Example Response (`200 OK`):**

```json
{
  "updated_count": 2
}
```

- **Possible Error Codes:**
  - `401`: Missing or invalid `Bearer` token.
  - `403`: Missing profile or disallowed role.

---

### `PATCH /api/notifications/:id/read`

Marks a single notification owned by the authenticated user as read.

- **Roles:** `KITCHEN`, `NGO`, `ADMIN`
- **Path Parameters:**

| Parameter | Type | Required | Constraints |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Valid UUID |

- **Example Response (`200 OK`):**

```json
{
  "notification": {
    "id": "e41f57c2-4d35-4452-9115-8b9f9cf910ab",
    "user_id": "ca208dc4-c672-48b5-a322-e50b64fc5794",
    "listing_id": "7d33a195-5690-4c8e-9a44-47ecea19a83e",
    "message": "New surplus food: 50 x Veg biryani at Mess Block A, pick up before 2026-12-03T14:23:56.582+00:00",
    "is_read": true,
    "created_at": "2026-12-03T10:24:52.912000+00:00"
  }
}
```

- **Possible Error Codes:**
  - `400`: `:id` is not a valid UUID.
  - `401`: Missing or invalid `Bearer` token.
  - `403`: Missing profile or disallowed role.
  - `404`: Notification does not exist or belongs to a different user (`{ "error": "Notification not found" }`).

---

## Impact (`/api/impact`)

### `GET /api/impact`

Computes `meals_saved` (sum of `quantity` where `status = 'COLLECTED'`), `completed_donations` (count where `status = 'COLLECTED'`), `active_listings` (count where `status = 'AVAILABLE'`), and `claimed_pending` (count where `status = 'CLAIMED'`), scoped by role (`KITCHEN`: `kitchen_id`, `NGO`: `claimed_by`, `ADMIN`: whole platform).

- **Roles:** `KITCHEN`, `NGO`, `ADMIN`
- **Parameters:** None
- **Example Response (`200 OK`):**

```json
{
  "meals_saved": 50,
  "completed_donations": 1,
  "active_listings": 2,
  "claimed_pending": 1
}
```

- **Possible Error Codes:**
  - `401`: Missing or invalid `Bearer` token.
  - `403`: Missing profile or disallowed role.

---

## Admin (`/api/admin`)

### `GET /api/admin/listings`

Returns all listings across the platform ordered newest first (`created_at` descending), with joined `kitchen` name and `ngo` name (`null` when unclaimed).

- **Roles:** `ADMIN`
- **Query Parameters:**

| Parameter | Type | Required | Constraints |
| --- | --- | --- | --- |
| `status` | `string` | No | `"AVAILABLE"`, `"CLAIMED"`, `"COLLECTED"`, or `"EXPIRED"` |

- **Example Response (`200 OK`):**

```json
{
  "listings": [
    {
      "id": "7d33a195-5690-4c8e-9a44-47ecea19a83e",
      "kitchen_id": "d3e7e8e9-fd64-4761-b69e-4c4e019e4fa7",
      "food_type": "Veg biryani",
      "quantity": 50,
      "cooked_at": "2026-12-03T10:23:57.503+00:00",
      "safe_until": "2026-12-03T14:23:56.582+00:00",
      "pickup_location": "Mess Block A",
      "lat": null,
      "lng": null,
      "details": "Packed in steel containers",
      "checklist_confirmed": true,
      "status": "COLLECTED",
      "claimed_by": "ca208dc4-c672-48b5-a322-e50b64fc5794",
      "claimed_at": "2026-12-03T10:24:56.357007+00:00",
      "collected_at": "2026-12-03T10:24:58.493626+00:00",
      "created_at": "2026-12-03T10:24:52.573018+00:00",
      "kitchen": {
        "name": "Central Mess"
      },
      "ngo": {
        "name": "Helping Hands"
      }
    }
  ]
}
```

- **Possible Error Codes:**
  - `400`: Invalid `?status=` value (note: `"ALL"` is not accepted here; omit `status` to list all statuses).
  - `401`: Missing or invalid `Bearer` token.
  - `403`: Missing profile or caller role is not `ADMIN`.

---

## Notes

Observed differences and quirks in the current implementation:

1. **Top-level vs. wrapped JSON response shapes:**
   - `GET /api/auth/me` returns the profile object directly (`{ "id": ..., "role": ... }`), whereas `POST /api/auth/register` wraps it in `{ "profile": { ... } }` and `POST /api/auth/login` returns `{ "access_token": ..., "profile": { ... } }`.
   - `GET /api/impact` returns the four metric fields at the top level (`{ "meals_saved": ..., ... }`), whereas listing, notification, and registration endpoints wrap responses in `{ "listing": ... }`, `{ "listings": [...] }`, `{ "notification": ... }`, `{ "notifications": [...] }`, and `{ "updated_count": ... }`.
2. **Inconsistent `kitchen` / `ngo` nested fields on listing responses:**
   - `GET /api/listings`, `GET /api/listings/:id`, `POST /api/listings/:id/claim`, `PATCH /api/listings/:id/collect`, and `GET /api/ngo/claims` include `"kitchen": { "name": ..., "address": ... }`.
   - `POST /api/listings` and `GET /api/kitchen/listings` omit the nested `kitchen` object.
   - `GET /api/admin/listings` includes `"kitchen": { "name": ... }` (without `address`) and `"ngo": { "name": ... }` (or `null`).
3. **Different `?status=` behavior between `GET /api/listings` and `GET /api/admin/listings`:**
   - `GET /api/listings` accepts `?status=ALL` (for `ADMIN`), defaults to `AVAILABLE` with `safe_until > now()`, and returns `403` if an `NGO` requests any status other than `AVAILABLE`.
   - `GET /api/admin/listings` does not accept `?status=ALL` (`400`), returns all statuses when `?status=` is omitted, and does not filter `AVAILABLE` rows by `safe_until > now()`.
4. **Error payload shapes:**
   - Zod validation failures (`400`) return `{ "error": "...", "errors": [{ "field": "...", "message": "..." }] }`, while `auth`, `requireRole`, `404`, `409`, and `errorHandler` responses return `{ "error": "..." }`.
   - `POST /api/auth/register` forwards Supabase Auth's `4xx` status code (such as `422` on duplicate email) rather than mapping it to `409`.
5. **Ordering differences:**
   - `GET /api/kitchen/listings` and `GET /api/admin/listings` sort newest first by `created_at` descending, whereas `GET /api/ngo/claims` sorts by `claimed_at` descending.
6. **`active_listings` for `NGO` in `GET /api/impact`:**
   - Because `GET /api/impact` scopes all counts for `NGO` by `claimed_by = req.user.id` and `AVAILABLE` listings have `claimed_by = null`, `active_listings` is always `0` for `NGO` callers.
