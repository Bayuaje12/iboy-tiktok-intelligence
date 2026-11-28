import type {
  AiReport,
  ConnectedAccount,
  DashboardStats,
  DetectedChange,
  Notification,
  ProfileSnapshot,
  Target,
  VideoSnapshot,
} from "@/types";

const now = new Date();
const iso = (minsAgo: number) => new Date(now.getTime() - minsAgo * 60_000).toISOString();

export const mockTargets: Target[] = [
  {
    id: "tgt_1",
    userId: "usr_1",
    connectedAccountId: "acc_1",
    alias: "Brand Official",
    tiktokUsername: "iboy.official",
    status: "active",
    syncStatus: "success",
    lastSyncAt: iso(12),
    createdAt: iso(60 * 24 * 20),
  },
  {
    id: "tgt_2",
    userId: "usr_1",
    connectedAccountId: "acc_1",
    alias: "Campaign Watch",
    tiktokUsername: "trendwatch.id",
    status: "active",
    syncStatus: "success",
    lastSyncAt: iso(25),
    createdAt: iso(60 * 24 * 12),
  },
  {
    id: "tgt_3",
    userId: "usr_1",
    alias: "Competitor Pulse",
    tiktokUsername: "public.creator",
    status: "pending_auth",
    syncStatus: "idle",
    createdAt: iso(60 * 24 * 3),
  },
];

export const mockAccounts: ConnectedAccount[] = [
  {
    id: "acc_1",
    userId: "usr_1",
    platform: "tiktok",
    openId: "mock_open_id",
    username: "xiao_bayu",
    displayName: "Bayu",
    avatarUrl: "",
    scopes: ["user.info.basic", "video.list"],
    status: "active",
    lastSyncAt: iso(12),
    createdAt: iso(60 * 24 * 30),
  },
];

export const mockProfileSnapshots: ProfileSnapshot[] = [
  {
    id: "ps_1",
    targetId: "tgt_1",
    capturedAt: iso(12),
    username: "iboy.official",
    displayName: "IBOY Official",
    bio: "Public trend intelligence. Official updates.",
    isVerified: false,
    followersCount: 12840,
    followingCount: 120,
    likesCount: 84210,
    videoCount: 86,
    source: "mock",
  },
  {
    id: "ps_2",
    targetId: "tgt_2",
    capturedAt: iso(25),
    username: "trendwatch.id",
    displayName: "TrendWatch ID",
    bio: "Watching public trends.",
    isVerified: true,
    followersCount: 52300,
    followingCount: 310,
    likesCount: 410230,
    videoCount: 214,
    source: "mock",
  },
];

export const mockVideos: VideoSnapshot[] = [
  {
    id: "vid_1",
    targetId: "tgt_1",
    videoId: "7391001",
    capturedAt: iso(12),
    caption: "Public trend breakdown: what changed this week",
    coverUrl: "",
    publishedAt: iso(60 * 24),
    videoUrl: "https://www.tiktok.com/@iboy.official/video/7391001",
    durationSec: 34,
    viewCount: 25400,
    likeCount: 2310,
    commentCount: 184,
    shareCount: 96,
    source: "mock",
  },
  {
    id: "vid_2",
    targetId: "tgt_1",
    videoId: "7391002",
    capturedAt: iso(12),
    caption: "How to read engagement signals responsibly",
    coverUrl: "",
    publishedAt: iso(60 * 48),
    videoUrl: "https://www.tiktok.com/@iboy.official/video/7391002",
    durationSec: 41,
    viewCount: 18200,
    likeCount: 1704,
    commentCount: 122,
    shareCount: 61,
    source: "mock",
  },
  {
    id: "vid_3",
    targetId: "tgt_2",
    videoId: "8800111",
    capturedAt: iso(25),
    caption: "Hashtag momentum report #publicdata",
    coverUrl: "",
    publishedAt: iso(60 * 30),
    videoUrl: "https://www.tiktok.com/@trendwatch.id/video/8800111",
    durationSec: 27,
    viewCount: 80100,
    likeCount: 6400,
    commentCount: 503,
    shareCount: 420,
    source: "mock",
  },
];

export const mockChanges: DetectedChange[] = [
  {
    id: "chg_1",
    targetId: "tgt_1",
    type: "stats",
    field: "followersCount",
    oldValue: 12710,
    newValue: 12840,
    detectedAt: iso(12),
    summary: "Followers increased by 130 since last snapshot.",
  },
  {
    id: "chg_2",
    targetId: "tgt_1",
    type: "video",
    field: "new_video",
    oldValue: null,
    newValue: "7391001",
    detectedAt: iso(60 * 24),
    summary: "New public video detected on authorized target.",
  },
  {
    id: "chg_3",
    targetId: "tgt_2",
    type: "profile",
    field: "bio",
    oldValue: "Public trends.",
    newValue: "Watching public trends.",
    detectedAt: iso(90),
    summary: "Profile bio changed.",
  },
];

export const mockNotifications: Notification[] = [
  {
    id: "ntf_1",
    userId: "usr_1",
    targetId: "tgt_1",
    type: "report_ready",
    title: "Gemini report ready",
    message: "Daily summary for Brand Official is available.",
    read: false,
    createdAt: iso(10),
  },
  {
    id: "ntf_2",
    userId: "usr_1",
    targetId: "tgt_1",
    type: "stats_changed",
    title: "Public stats changed",
    message: "Followers increased by 130 for @iboy.official.",
    read: false,
    createdAt: iso(12),
  },
  {
    id: "ntf_3",
    userId: "usr_1",
    targetId: "tgt_3",
    type: "oauth_expired",
    title: "Authorization needed",
    message: "Competitor Pulse needs TikTok OAuth before sync can run.",
    read: true,
    createdAt: iso(300),
  },
];

export const mockReports: AiReport[] = [
  {
    id: "rpt_1",
    userId: "usr_1",
    targetId: "tgt_1",
    kind: "daily",
    title: "Daily Summary - Brand Official",
    summary:
      "Public profile metrics show modest follower growth and stable publishing cadence over the latest snapshot window.",
    facts: [
      "Followers increased from 12,710 to 12,840 (+130).",
      "A new public video (7391001) was detected in the latest sync window.",
      "Engagement on recent videos remains within the observed recent range.",
    ],
    hypotheses: [
      "The recent trend-breakdown video may have contributed to follower growth.",
    ],
    uncertainties: [
      "Comment-level sentiment cannot be confirmed without an authorized comment data source.",
    ],
    recommendations: [
      "Compare next 3 snapshots before treating growth as a trend.",
      "Track video publish timing against follower deltas.",
    ],
    rawModel: "mock-gemini",
    createdAt: iso(10),
  },
];

export const mockDashboardStats: DashboardStats = {
  connectedAccounts: mockAccounts.length,
  totalTargets: mockTargets.length,
  latestVideos: mockVideos.length,
  detectedChanges: mockChanges.length,
  geminiStatus: "mock",
  tiktokStatus: "mock",
  lastSyncAt: iso(12),
};
