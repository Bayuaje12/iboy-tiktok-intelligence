# API Documentation

All endpoints are Next.js Route Handlers under `src/app/api`. Responses are JSON unless noted.

## Auth

### `POST /api/auth/register`
Creates a user via Supabase Auth (when configured).

Body:
```json
{ "name": "Bayu", "email": "bayu@example.com", "password": "password123" }
```
Responses:
- `200` `{ ok, userId, message }`
- `400` validation/auth error
- `503` Supabase not configured

### `POST /api/auth/login`
Signs in via Supabase Auth.

Body:
```json
{ "email": "bayu@example.com", "password": "password123" }
```

### `GET /api/auth/tiktok/callback`
TikTok OAuth callback placeholder. Validates presence of config; production must validate state, exchange code server-side, and store encrypted tokens.

## Health

### `GET /api/health`
Returns app status and environment checks.

## Targets

### `GET /api/targets`
Returns targets (mock data currently; replace with Supabase query).

### `POST /api/targets`
Validates and creates target (mock response until DB persistence wired).

Body:
```json
{ "alias": "Brand Official", "tiktokUsername": "iboy.official" }
```

## Reports

### `GET /api/reports/export?format=json|csv`
Exports reports as JSON or CSV attachment.

## Sync

### `POST /api/sync`
Protected cron/sync trigger.

Headers:
```
Authorization: Bearer <CRON_SECRET>
```

Responses:
- `200` accepted stub with workflow
- `401` invalid secret
- `503` missing CRON_SECRET

## Security Notes

- Validate all inputs.
- Never expose API keys/tokens to client.
- Use Supabase RLS and server-side auth checks before returning user data.
- Rate-limit public endpoints in production.
