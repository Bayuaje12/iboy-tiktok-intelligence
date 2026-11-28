# Development Guide

## Project Structure

```
src/
  app/                 # Next.js App Router pages and API routes
  components/          # UI, layout, charts, feature components
  lib/                 # env, supabase, data, tiktok, utils
  types/               # TypeScript types
supabase/
  migrations/          # SQL migrations
docs/                  # optional extra docs
tests/                 # vitest tests
```

## Local Development

1. Install dependencies: `npm install`
2. Copy env: `cp .env.example .env.local`
3. Run dev: `npm run dev`

## Mock Mode

Mock mode activates when `MOCK_MODE=true` or Supabase public env vars are missing. This allows UI and flow development without real credentials. Mock data lives in `src/lib/mock/data.ts`.

## Coding Conventions

- TypeScript strict mode.
- Zod for request validation.
- Server-side secrets only.
- Neubrutalism design tokens in `src/app/globals.css`.
- Reusable components in `src/components`.
- No fabricated data; unavailable fields must be marked unavailable.

## Testing

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Adding Real Supabase Integration

- Replace mock data access in `src/lib/data/store.ts` with Supabase queries.
- Add auth guards/middleware for protected routes.
- Persist targets, snapshots, jobs, changes, reports, notifications.
- Use service role only in server contexts.

## Adding Real TikTok Sync

- Implement OAuth state validation and token exchange.
- Store encrypted tokens in `oauth_tokens`.
- Respect approved scopes and rate limits.
- Save only permitted fields.
- Log sync jobs and errors.

## Adding Gemini Reports

- Call Gemini server-side only.
- Request structured JSON output.
- Validate schema before saving.
- Separate facts, hypotheses, uncertainties, recommendations.
- Never invent unavailable data.
