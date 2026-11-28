# TikTok API Setup Guide (Placeholder)

This guide explains where TikTok credentials belong and the steps required to enable real TikTok OAuth/API integration.

> **Important:** Do not invent credentials. Configure them only after obtaining them from TikTok for Developers. The app must not claim TikTok integration works until tested with valid authorized credentials.

## Required Environment Variables

Add to `.env.local` (never commit):

```env
TIKTOK_CLIENT_KEY=your-tiktok-client-key
TIKTOK_CLIENT_SECRET=your-tiktok-client-secret
TIKTOK_REDIRECT_URI=http://localhost:3000/api/auth/tiktok/callback
APP_URL=http://localhost:3000
```

For production, set `TIKTOK_REDIRECT_URI` and `APP_URL` to your Vercel domain.

## Setup Steps

### 1. Create TikTok Developer Account
- Go to TikTok for Developers and sign in/create a developer account.
- Complete required developer profile/verification steps.

### 2. Register Application
- Create an app in the TikTok developer console.
- Record the **Client Key** and **Client Secret**.

### 3. Configure Redirect URI
- Add the exact redirect URI used by this app:
  - Local: `http://localhost:3000/api/auth/tiktok/callback`
  - Production: `https://your-domain.vercel.app/api/auth/tiktok/callback`
- The URI must match exactly.

### 4. Request Approved Scopes
- Request only scopes needed and approved for your app.
- Typical starting scopes: `user.info.basic`, `video.list` (subject to TikTok approval/product availability).
- Do not request or assume access to private/unsupported data.

### 5. Obtain Credentials
- Copy Client Key and Client Secret into `.env.local`.
- Set `TIKTOK_REDIRECT_URI` to the registered callback.

### 6. Configure OAuth
- Ensure `APP_URL` is set correctly.
- The OAuth start URL is generated server-side by `src/lib/tiktok/oauth.ts`.
- Callback handler: `src/app/api/auth/tiktok/callback/route.ts`.
- Production implementation must:
  - validate `state` server-side,
  - exchange code for token server-side,
  - store tokens encrypted in Supabase (`oauth_tokens`),
  - never expose secrets/tokens to client.

### 7. Test the Connection
- Start app with valid env vars.
- Initiate OAuth flow from a connected account action.
- Confirm callback receives code/state and token exchange succeeds.
- Confirm snapshot sync fetches only permitted fields.
- Verify rate limits, error handling, and token refresh behavior.

## Limitations

- Display API and approved scopes determine available data.
- No guarantee of live data if TikTok does not provide it.
- Comments/mentions analytics module remains disabled until a legitimate authorized data source provides required fields.
