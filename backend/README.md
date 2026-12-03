# Demeter's Granary Backend

Node.js + Express backend powered by Supabase for connecting surplus food kitchens/messes with NGOs/volunteers.

## Environment Variables

Configure `.env` based on `.env.example`:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `SUPABASE_ANON_KEY`
- `PORT` (optional, defaults to `3000`)

## Running Locally

```bash
npm run dev
```

## Implemented Endpoints

### Health

- `GET /health` — Returns `{ "status": "ok" }`.

### Authentication (`/api/auth`)

- `POST /api/auth/register` — Registers a `KITCHEN` or `NGO` user (`email`, `password` min 8, `name`, `role`, optional `address`, `lat`, `lng`, and NGO-only `capacity`).
- `POST /api/auth/login` — Authenticates with `email` and `password`, returning `access_token` and `profile`.
- `GET /api/auth/me` — Protected by Bearer token auth; returns the authenticated user's profile (`req.user`).

### Listings (`/api/listings`, `/api/kitchen`, `/api/ngo`)

- `POST /api/listings` (`KITCHEN`) — Creates a surplus food listing (requires `checklist_confirmed: true` and future `safe_until` after `cooked_at`).
- `GET /api/listings` (`NGO`, `ADMIN`) — Lists `AVAILABLE` unexpired listings ordered by `safe_until` ascending with joined kitchen `name` and `address`; `ADMIN` can filter with `?status=`.
- `GET /api/listings/:id` (`NGO`, `ADMIN`, owning `KITCHEN`) — Returns a single listing by UUID.
- `GET /api/kitchen/listings` (`KITCHEN`) — Returns the authenticated kitchen's listings, newest first.
- `POST /api/listings/:id/claim` (`NGO`) — Atomically claims an available unexpired listing via `claim_listing` RPC (`409` on conflict/expired).
- `PATCH /api/listings/:id/collect` (`NGO`) — Atomically marks a claimed listing as collected via `collect_listing` RPC (`403` if not owned/claimed).
- `GET /api/ngo/claims` (`NGO`) — Returns listings claimed by the authenticated NGO, newest first.

### Notifications (`/api/notifications`)

- `GET /api/notifications` (`KITCHEN`, `NGO`, `ADMIN`) — Lists the user's notifications, newest first, limit 50, with optional `?unread=true`.
- `PATCH /api/notifications/read-all` (`KITCHEN`, `NGO`, `ADMIN`) — Marks all of the user's unread notifications as read.
- `PATCH /api/notifications/:id/read` (`KITCHEN`, `NGO`, `ADMIN`) — Marks a single notification owned by the user as read (`404` if not found or owned by another user).

### Impact & Admin (`/api/impact`, `/api/admin`)

- `GET /api/impact` (`KITCHEN`, `NGO`, `ADMIN`) — Returns `meals_saved`, `completed_donations`, `active_listings`, and `claimed_pending`, scoped by role.
- `GET /api/admin/listings` (`ADMIN`) — Returns all listings across the platform with kitchen and NGO names, optional `?status=` filter, newest first.

### Scheduled Jobs (`supabase/cron.sql`)

- `expire-listings` (`pg_cron`, every minute) — Marks `AVAILABLE` listings with `safe_until < now()` as `EXPIRED`.
