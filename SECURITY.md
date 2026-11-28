# Security

## Principles

- **Least privilege:** Only authorized, API-permitted public data.
- **Server-side secrets:** API keys/tokens never exposed to frontend.
- **No secret commits:** `.env*` ignored; use `.env.example`.
- **Validation:** All incoming API requests validated with Zod.
- **RLS:** Supabase Row Level Security enabled on all user-data tables.
- **Auditability:** Audit logs table for sensitive actions.

## Implemented Controls

- `.gitignore` excludes `.env`, `.env.local`, `.env*.local`.
- `.env.example` documents required variables.
- API routes validate input (`zod`) and return 4xx on invalid input.
- TikTok callback route checks for missing config and does not expose secrets.
- Sync endpoint requires `Authorization: Bearer <CRON_SECRET>`.
- Database schema includes RLS policies and ownership checks.
- `oauth_tokens` table has **no client RLS policies** (service role only) for sensitive token storage.
- Tokens must be encrypted at application layer before storage.

## Required Production Hardening

- Implement OAuth `state` generation/validation with secure server-side storage.
- Encrypt OAuth tokens (AES-GCM/KMS) before writing to `oauth_tokens`.
- Add rate limiting middleware (IP/user based) for public/auth endpoints.
- Add CSRF protections where applicable.
- Use Supabase Auth session checks on protected routes and API handlers.
- Rotate secrets regularly.
- Configure Vercel/Supabase secrets in platform env settings, not repo.
- Add dependency scanning and secret scanning in CI.

## Data Boundaries

- No TikTok scraping that violates terms.
- No DMs, passwords, private activity, or private location.
- No fabrication of unavailable data.
- No unsupported personal relationship conclusions.
- Mentions/comments analytics enabled only with legitimate authorized data source.

## Reporting

If you find a security issue, do not publish secrets or exploit details publicly. Contact the owner/developer privately.
