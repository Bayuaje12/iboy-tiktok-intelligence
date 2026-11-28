# Deployment Guide

## Target

- **Repository:** GitHub public repo `iboy-tiktok-intelligence`
- **Hosting:** Vercel
- **Database/Auth:** Supabase

## Prerequisites

- Node.js 20+
- npm
- Supabase project
- Google Gemini API key (for AI reports)
- TikTok Developer app credentials (for real TikTok sync)
- Vercel account
- GitHub account/repo access

## 1. Local Setup

```bash
npm install
cp .env.example .env.local
# fill env vars
npm run lint
npm run typecheck
npm run test
npm run build
npm run dev
```

## 2. Supabase Setup

1. Create Supabase project.
2. In SQL Editor, run migration: `supabase/migrations/0001_init.sql`.
3. Enable Auth providers as needed (Email).
4. Copy project URL, anon key, and service role key into env.
5. Configure RLS policies (included in migration) and verify with tests.

## 3. GitHub

```bash
git init
git add .
git commit -m "Initial IBOY TIKTOK INTELLIGENCE implementation"
# create public repo named iboy-tiktok-intelligence
# push main
```

Use GitHub Actions CI workflow in `.github/workflows/ci.yml`.

## 4. Vercel

1. Import GitHub repository into Vercel.
2. Set environment variables from `.env.example`.
3. Deploy.
4. Set production `APP_URL` and `TIKTOK_REDIRECT_URI`.

## 5. Cron / Sync

Intended cadence: every 15 minutes.

Options:
- Supabase Cron + Edge Function calling secure sync endpoint
- Vercel Cron (if configured) calling `/api/sync` with `Authorization: Bearer $CRON_SECRET`

Ensure:
- idempotency
- job locking
- retry with exponential backoff
- rate-limit respect
- error logging

## 6. Post-Deploy Checks

- `/api/health` returns expected checks
- Auth login/register works with Supabase
- RLS prevents cross-user access
- TikTok OAuth callback works with valid credentials
- Sync endpoint rejects missing/invalid CRON_SECRET
- Reports export returns CSV/JSON

## Missing Credentials / Permissions

If Vercel/GitHub/Supabase/TikTok credentials are not available, do not fabricate deployment success. Complete local build/tests, document exact missing values, and hand off manual steps.
