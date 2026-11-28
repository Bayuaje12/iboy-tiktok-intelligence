-- IBOY TIKTOK INTELLIGENCE - initial schema
-- Apply in Supabase SQL editor or via Supabase CLI.

create extension if not exists pgcrypto;

-- Profiles (app users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  name text not null default '',
  role text not null default 'owner' check (role in ('owner','admin','viewer')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Connected TikTok accounts (authorized via OAuth)
create table if not exists public.connected_accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  platform text not null default 'tiktok' check (platform = 'tiktok'),
  open_id text not null,
  username text not null,
  display_name text not null default '',
  avatar_url text,
  scopes text[] not null default '{}',
  status text not null default 'active' check (status in ('active','expired','revoked')),
  last_sync_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, platform, open_id)
);

-- OAuth tokens (store encrypted at application layer; never expose to client)
create table if not exists public.oauth_tokens (
  id uuid primary key default gen_random_uuid(),
  connected_account_id uuid not null references public.connected_accounts(id) on delete cascade,
  access_token_encrypted text not null,
  refresh_token_encrypted text,
  token_type text,
  scope text,
  expires_at timestamptz,
  refresh_expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (connected_account_id)
);

-- Targets
create table if not exists public.targets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  connected_account_id uuid references public.connected_accounts(id) on delete set null,
  alias text not null,
  tiktok_username text not null,
  status text not null default 'pending_auth' check (status in ('active','paused','error','pending_auth')),
  sync_status text not null default 'idle' check (sync_status in ('idle','running','success','failed')),
  last_sync_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Profile snapshots
create table if not exists public.profile_snapshots (
  id uuid primary key default gen_random_uuid(),
  target_id uuid not null references public.targets(id) on delete cascade,
  captured_at timestamptz not null default now(),
  username text not null,
  display_name text,
  avatar_url text,
  bio text,
  is_verified boolean,
  followers_count bigint,
  following_count bigint,
  likes_count bigint,
  video_count bigint,
  source text not null default 'tiktok_api' check (source in ('tiktok_api','mock')),
  raw_payload jsonb
);

-- Video snapshots
create table if not exists public.video_snapshots (
  id uuid primary key default gen_random_uuid(),
  target_id uuid not null references public.targets(id) on delete cascade,
  video_id text not null,
  captured_at timestamptz not null default now(),
  caption text,
  cover_url text,
  published_at timestamptz,
  video_url text,
  duration_sec integer,
  view_count bigint,
  like_count bigint,
  comment_count bigint,
  share_count bigint,
  source text not null default 'tiktok_api' check (source in ('tiktok_api','mock')),
  raw_payload jsonb
);

-- Analytics snapshots (aggregated)
create table if not exists public.analytics_snapshots (
  id uuid primary key default gen_random_uuid(),
  target_id uuid not null references public.targets(id) on delete cascade,
  captured_at timestamptz not null default now(),
  window text not null default 'daily',
  metrics jsonb not null default '{}'::jsonb,
  source text not null default 'tiktok_api' check (source in ('tiktok_api','mock'))
);

-- Sync jobs
create table if not exists public.sync_jobs (
  id uuid primary key default gen_random_uuid(),
  target_id uuid not null references public.targets(id) on delete cascade,
  status text not null default 'queued' check (status in ('queued','running','success','failed')),
  started_at timestamptz,
  finished_at timestamptz,
  error text,
  attempt integer not null default 0,
  idempotency_key text,
  created_at timestamptz not null default now()
);

-- Detected changes
create table if not exists public.detected_changes (
  id uuid primary key default gen_random_uuid(),
  target_id uuid not null references public.targets(id) on delete cascade,
  type text not null check (type in ('profile','video','stats')),
  field text not null,
  old_value jsonb,
  new_value jsonb,
  detected_at timestamptz not null default now(),
  summary text not null
);

-- AI reports
create table if not exists public.ai_reports (
  id uuid primary key default gen_random_uuid(),
  target_id uuid references public.targets(id) on delete set null,
  user_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null check (kind in ('daily','weekly','target','comparison')),
  title text not null,
  summary text not null,
  facts jsonb not null default '[]'::jsonb,
  hypotheses jsonb not null default '[]'::jsonb,
  uncertainties jsonb not null default '[]'::jsonb,
  recommendations jsonb not null default '[]'::jsonb,
  raw_model text,
  created_at timestamptz not null default now()
);

-- Notifications
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  target_id uuid references public.targets(id) on delete set null,
  type text not null check (type in ('new_video','profile_changed','stats_changed','oauth_expired','sync_failed','report_ready')),
  title text not null,
  message text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Audit logs
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  action text not null,
  entity text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Indexes
create index if not exists idx_connected_accounts_user_id on public.connected_accounts(user_id);
create index if not exists idx_targets_user_id on public.targets(user_id);
create index if not exists idx_targets_connected_account_id on public.targets(connected_account_id);
create index if not exists idx_profile_snapshots_target_captured on public.profile_snapshots(target_id, captured_at desc);
create index if not exists idx_video_snapshots_target_captured on public.video_snapshots(target_id, captured_at desc);
create index if not exists idx_video_snapshots_target_video on public.video_snapshots(target_id, video_id);
create index if not exists idx_analytics_snapshots_target_captured on public.analytics_snapshots(target_id, captured_at desc);
create index if not exists idx_sync_jobs_target_created on public.sync_jobs(target_id, created_at desc);
create index if not exists idx_sync_jobs_status on public.sync_jobs(status);
create index if not exists idx_detected_changes_target_detected on public.detected_changes(target_id, detected_at desc);
create index if not exists idx_ai_reports_user_created on public.ai_reports(user_id, created_at desc);
create index if not exists idx_ai_reports_target_created on public.ai_reports(target_id, created_at desc);
create index if not exists idx_notifications_user_created on public.notifications(user_id, created_at desc);
create index if not exists idx_notifications_user_read on public.notifications(user_id, read);
create index if not exists idx_audit_logs_user_created on public.audit_logs(user_id, created_at desc);
create unique index if not exists idx_sync_jobs_idempotency on public.sync_jobs(idempotency_key) where idempotency_key is not null;

-- updated_at trigger
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at before update on public.profiles for each row execute function public.set_updated_at();
drop trigger if exists trg_connected_accounts_updated_at on public.connected_accounts;
create trigger trg_connected_accounts_updated_at before update on public.connected_accounts for each row execute function public.set_updated_at();
drop trigger if exists trg_oauth_tokens_updated_at on public.oauth_tokens;
create trigger trg_oauth_tokens_updated_at before update on public.oauth_tokens for each row execute function public.set_updated_at();
drop trigger if exists trg_targets_updated_at on public.targets;
create trigger trg_targets_updated_at before update on public.targets for each row execute function public.set_updated_at();

-- RLS
alter table public.profiles enable row level security;
alter table public.connected_accounts enable row level security;
alter table public.oauth_tokens enable row level security;
alter table public.targets enable row level security;
alter table public.profile_snapshots enable row level security;
alter table public.video_snapshots enable row level security;
alter table public.analytics_snapshots enable row level security;
alter table public.sync_jobs enable row level security;
alter table public.detected_changes enable row level security;
alter table public.ai_reports enable row level security;
alter table public.notifications enable row level security;
alter table public.audit_logs enable row level security;

-- Profiles: owner only
create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles for insert with check (auth.uid() = id);

-- Connected accounts: owner only
create policy "connected_accounts_owner" on public.connected_accounts for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- OAuth tokens: no direct client access; service role only (no policies for anon/authenticated)
-- This intentionally leaves no policies so only service_role bypasses RLS.

-- Targets: owner only
create policy "targets_owner" on public.targets for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Snapshots/changes/jobs: owner via target
create policy "profile_snapshots_owner" on public.profile_snapshots for select
  using (exists (select 1 from public.targets t where t.id = target_id and t.user_id = auth.uid()));
create policy "video_snapshots_owner" on public.video_snapshots for select
  using (exists (select 1 from public.targets t where t.id = target_id and t.user_id = auth.uid()));
create policy "analytics_snapshots_owner" on public.analytics_snapshots for select
  using (exists (select 1 from public.targets t where t.id = target_id and t.user_id = auth.uid()));
create policy "sync_jobs_owner" on public.sync_jobs for select
  using (exists (select 1 from public.targets t where t.id = target_id and t.user_id = auth.uid()));
create policy "detected_changes_owner" on public.detected_changes for select
  using (exists (select 1 from public.targets t where t.id = target_id and t.user_id = auth.uid()));

-- AI reports: owner
create policy "ai_reports_owner" on public.ai_reports for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Notifications: owner
create policy "notifications_owner" on public.notifications for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Audit logs: owner read
create policy "audit_logs_owner_select" on public.audit_logs for select
  using (auth.uid() = user_id);
