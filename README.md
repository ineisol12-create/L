# CLIP//MONEY

YouTube discovery + licensed clip workflow + Instagram Reels publishing.

## Important YouTube limitation
The YouTube Data API can search videos and filter for Creative Commons metadata, but it does not provide a general-purpose video download endpoint. This app deliberately does not scrape YouTube, bypass restrictions, or download arbitrary videos. It uses YouTube as a discovery/source-reference tool. The creator must separately provide/authorise the actual video file or a permitted download method. The app requires the user to confirm rights before upload. A Creative Commons filter is not a substitute for checking the individual licence, third-party footage/audio rights, attribution and commercial-use terms.

## Setup
1. Create a Google Cloud project, enable YouTube Data API v3, create an API key, and set YOUTUBE_API_KEY.
2. Create a Meta developer app with Instagram API using Instagram Login. Configure redirect URI exactly as https://YOUR-DOMAIN/api/instagram/callback and request instagram_business_basic and instagram_business_content_publish.
3. Create Cloudinary account and unsigned video upload preset. Configure NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME and NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET. Review free tier limits; avoid paid upgrades.
4. Copy .env.example to .env.local and set all values. APP_ENCRYPTION_SECRET must be at least 32 characters.
5. npm install && npm run dev.

## Deploy
Import this GitHub repo into Vercel. Add environment variables in project settings, deploy, then set the production callback URL in both Vercel and Meta. HTTPS is required. Free tiers have limits and are not unlimited.

## Current scope
- YouTube Data API search, Creative Commons filter, embeddable videos and watch links.
- Upload a separately obtained authorised edited clip to Cloudinary.
- Queue lives in browser memory only; refresh clears the queue. Add a database for persistence before production.
- Instagram OAuth, encrypted HTTP-only session cookie and manual Reel publishing.
- No automatic YouTube downloading, AI highlight detection, trimming, transcription, or unattended scheduling in this starter.
- Add privacy policy, data deletion process, rate limits, audit logs, app review and security review before public launch.

Official docs: https://developers.google.com/youtube/v3/docs/search/list and https://developers.google.com/youtube/terms/developer-policies ; https://developers.facebook.com/docs/instagram-platform/