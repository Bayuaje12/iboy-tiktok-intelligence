# Database Schema

Migration: `supabase/migrations/0001_init.sql`

## Tables

| Table | Purpose |
|---|---|
| `profiles` | App user profile linked to `auth.users` |
| `connected_accounts` | Authorized TikTok accounts per user |
| `oauth_tokens` | Encrypted OAuth tokens (service-role only access) |
| `targets` | Monitored targets/aliases |
| `profile_snapshots` | Point-in-time profile data |
| `video_snapshots` | Point-in-time video data |
| `analytics_snapshots` | Aggregated metrics snapshots |
| `sync_jobs` | Sync execution records |
| `detected_changes` | Snapshot comparison results |
| `ai_reports` | Gemini structured reports |
| `notifications` | User notifications |
| `audit_logs` | Security/audit trail |

## Key Relationships

- `profiles.id -> auth.users.id`
- `connected_accounts.user_id -> profiles.id`
- `oauth_tokens.connected_account_id -> connected_accounts.id`
- `targets.user_id -> profiles.id`
- `targets.connected_account_id -> connected_accounts.id`
- `*_snapshots.target_id -> targets.id`
- `sync_jobs.target_id -> targets.id`
- `detected_changes.target_id -> targets.id`
- `ai_reports.user_id -> profiles.id`
- `notifications.user_id -> profiles.id`

## Indexes

Indexes are added for common access patterns: owner lookup, target/time lookups, notification read status, sync job status, idempotency key.

## RLS / Ownership

- RLS enabled on all tables.
- Owner policies restrict reads/writes to `auth.uid()`.
- Snapshot/change/job read access is scoped through target ownership.
- `oauth_tokens` has **no client policies** - intended for service role only.

## Token Security

`oauth_tokens` stores encrypted token fields (`access_token_encrypted`, `refresh_token_encrypted`). Encryption/decryption must be handled in server-side application code before insert/select.

## Data Integrity Rules

- Store only API-permitted fields.
- Mark unavailable fields as null/unavailable in UI.
- Never fabricate missing values.
- Keep snapshot timestamps and source.
