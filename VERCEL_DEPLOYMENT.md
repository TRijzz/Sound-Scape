# Deploying on Vercel

Deploy the repository root. The Vercel configuration builds the React app and installs the server dependencies. The API runs as a Vercel Node.js function under /api.

## Environment

Set MONGO_URI to the connection string for the populated MongoDB database used by the app. A local MongoDB address is unavailable from Vercel. Confirm the URI selects the correct database.

The existing server also requires its integration settings at startup. In particular, configure the Google OAuth client settings and an email provider (RESEND_API_KEY or SMTP_USER and SMTP_PASS). Copy the applicable environment variables from your previous backend deployment into Vercel's project environment settings. Redeploy after changing settings. Do not commit .env files.

## Media

Files committed under public are copied into the React build. The repository currently contains approximately 771 MB of songs. Check your deployment's size limits and build logs. Database records must reference paths that exist with the same spelling and capitalization. For a growing library, use persistent object storage with URLs stored in MongoDB. Server-side disk uploads are not persistent on Vercel and the existing upload workflow needs storage integration before it can be used there.

## Verification

Open /api/health and /api/songs on the deployment. The first should return JSON and the second should return song data when the database is populated. Open a song's audio URL directly to confirm the file exists. Check Vercel function logs if the API returns 500 or 503.

The local server still supports its existing scheduler. In-process schedules do not run reliably on Vercel. Configure a separate scheduled job if periodic Spotify refresh is needed.
