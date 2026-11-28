export type TargetStatus = "active" | "paused" | "error" | "pending_auth";
export type SyncStatus = "idle" | "running" | "success" | "failed";
export type NotificationType =
  | "new_video"
  | "profile_changed"
  | "stats_changed"
  | "oauth_expired"
  | "sync_failed"
  | "report_ready";

export interface Profile {
  id: string;
  email: string;
  name: string;
  role: "owner" | "admin" | "viewer";
  createdAt: string;
}

export interface ConnectedAccount {
  id: string;
  userId: string;
  platform: "tiktok";
  openId: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
  scopes: string[];
  status: "active" | "expired" | "revoked";
  lastSyncAt?: string;
  createdAt: string;
}

export interface Target {
  id: string;
  userId: string;
  connectedAccountId?: string;
  alias: string;
  tiktokUsername: string;
  status: TargetStatus;
  syncStatus: SyncStatus;
  lastSyncAt?: string;
  createdAt: string;
}

export interface ProfileSnapshot {
  id: string;
  targetId: string;
  capturedAt: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
  bio?: string;
  isVerified?: boolean;
  followersCount?: number;
  followingCount?: number;
  likesCount?: number;
  videoCount?: number;
  source: "tiktok_api" | "mock";
}

export interface VideoSnapshot {
  id: string;
  targetId: string;
  videoId: string;
  capturedAt: string;
  caption?: string;
  coverUrl?: string;
  publishedAt?: string;
  videoUrl?: string;
  durationSec?: number;
  viewCount?: number;
  likeCount?: number;
  commentCount?: number;
  shareCount?: number;
  source: "tiktok_api" | "mock";
}

export interface DetectedChange {
  id: string;
  targetId: string;
  type: "profile" | "video" | "stats";
  field: string;
  oldValue?: string | number | null;
  newValue?: string | number | null;
  detectedAt: string;
  summary: string;
}

export interface AiReport {
  id: string;
  targetId?: string;
  userId: string;
  kind: "daily" | "weekly" | "target" | "comparison";
  title: string;
  summary: string;
  facts: string[];
  hypotheses: string[];
  uncertainties: string[];
  recommendations: string[];
  rawModel?: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  targetId?: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface SyncJob {
  id: string;
  targetId: string;
  status: "queued" | "running" | "success" | "failed";
  startedAt?: string;
  finishedAt?: string;
  error?: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  userId?: string;
  action: string;
  entity: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
}

export interface DashboardStats {
  connectedAccounts: number;
  totalTargets: number;
  latestVideos: number;
  detectedChanges: number;
  geminiStatus: "ready" | "missing_key" | "mock";
  tiktokStatus: "ready" | "missing_credentials" | "mock";
  lastSyncAt?: string;
}
