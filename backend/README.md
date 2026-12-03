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
