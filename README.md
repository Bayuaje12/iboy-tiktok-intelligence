# IBOY TIKTOK INTELLIGENCE

**Understand Public Trends. Powered by Gemini.**

Developed by **Bayu**  
TikTok Developer: **@xiao_bayu**  
WhatsApp Channel: https://whatsapp.com/channel/0029VbDBvM5DOQIeIJOUIz2a

## Overview

IBOY TIKTOK INTELLIGENCE is a Social Media Public Analytics platform built with Next.js, Supabase, and Google Gemini. It is designed to manage authorized TikTok targets, store snapshots, detect changes, and generate structured AI reports.

> **Data integrity:** This platform only uses authorized, API-permitted public data. It does **not** scrape TikTok, access private DMs/passwords/private activity/location, or fabricate unavailable data.

## Features

- Neubrutalism dashboard UI (Tailwind CSS, Lucide icons, Recharts)
- Multi-target management (add/edit/remove/status)
- Profile, video, and analytics snapshot architecture
- Change detection and notification center
- Gemini AI report structure (facts, hypotheses, uncertainties, recommendations)
- Supabase PostgreSQL schema + RLS migrations
- API routes with validation and secure cron endpoint pattern
- Mock mode for local development without credentials
- Export reports as CSV/JSON

## Tech Stack

- **Frontend:** Next.js App Router, TypeScript, Tailwind CSS, shadcn-style primitives, Recharts
- **Backend:** Next.js Route Handlers, Zod validation
- **Database/Auth:** Supabase PostgreSQL, Supabase Auth, RLS
- **AI:** Google Gemini API (server-side)
- **TikTok:** Official TikTok for Developers OAuth/API (authorized scopes only)
- **Deployment:** GitHub + Vercel

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

Without credentials, the app runs in **mock/setup mode** with sample data and clear status indicators.

## Scripts

```bash
npm run dev        # Start dev server
npm run lint       # ESLint
npm run typecheck  # TypeScript checks
npm run test       # Vitest
npm run build      # Production build
```

## Documentation

- [DEVELOPMENT.md](./DEVELOPMENT.md)
- [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
- [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md)
- [DEPLOYMENT.md](./DEPLOYMENT.md)
- [TIKTOK_API_SETUP.md](./TIKTOK_API_SETUP.md)
- [SECURITY.md](./SECURITY.md)

## Environment Variables

See [.env.example](./.env.example). Do not commit secrets.

## Responsible Use

- No scraping that violates TikTok terms.
- No private data access (DMs, passwords, private activity, private location).
- No unsupported conclusions about personal relationships.
- Unavailable fields are displayed as unavailable, never invented.

## License

Private/project use as defined by repository owner. Developed by Bayu.
