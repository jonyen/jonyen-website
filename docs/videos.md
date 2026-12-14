# Videos

`jonyen.com/videos` lists videos, and each one plays at `jonyen.com/videos/<slug>`.
The pages are part of the React app (`src/components/videos/`). The video files
themselves live in a Cloudflare R2 bucket served at `videos.jonyen.com`, because
they are far too big for the repo or for Workers static assets (25 MiB per file).

R2 charges about $0.015 per GB per month for storage (the first 10 GB are free)
and nothing for downloads, so a 1 GB, 30-minute video costs about 1.5 cents a
month however many people watch it.

## One-time setup

1. **Create the bucket.** In the Cloudflare dashboard: R2 Object Storage, then
   Create bucket. Name it `jonyen-videos`.
2. **Give it the domain.** Open the bucket, then Settings, then Custom Domains,
   then Connect Domain, and enter `videos.jonyen.com`. Cloudflare adds the DNS
   record itself. Leave the `r2.dev` public URL turned off.
3. **Make an upload token.** R2 Object Storage, then Manage API tokens, then
   Create API token, with Object Read & Write on `jonyen-videos` only. Keep the
   Access Key ID and Secret Access Key it shows you; they are shown only once.
4. **Install the tools** on your Mac:

   ```bash
   brew install ffmpeg rclone
   ```

5. **Point rclone at R2.** The dashboard's 300 MB upload limit is too small for
   long videos, and rclone uploads big files in parts. Add this to
   `~/.config/rclone/rclone.conf`, with your account ID and the token from step 3:

   ```ini
   [r2]
   type = s3
   provider = Cloudflare
   access_key_id = <Access Key ID>
   secret_access_key = <Secret Access Key>
   endpoint = https://<ACCOUNT_ID>.r2.cloudflarestorage.com
   acl = private
   no_check_bucket = true
   ```

## Adding a video

1. **Encode it for the web.** This makes a 1080p (or smaller, never upscaled)
   H.264 MP4 at about 5 Mbps, roughly 1.1 GB for 30 minutes. `+faststart` puts
   the index at the front of the file so playback starts right away instead of
   after the whole file downloads; without it, long videos will not play until
   they have loaded.

   ```bash
   ffmpeg -i input.mov \
     -c:v libx264 -preset slow -crf 23 -maxrate 5M -bufsize 10M \
     -vf "scale=-2:'min(1080,ih)'" \
     -c:a aac -b:a 128k \
     -movflags +faststart \
     my-talk.mp4
   ```

   HandBrake works too: use the "Fast 1080p30" preset and tick "Web Optimized".

2. **Make a poster image** (optional, shown before playback and in the list):

   ```bash
   ffmpeg -ss 00:00:05 -i my-talk.mp4 -frames:v 1 -q:v 3 my-talk.jpg
   ```

3. **Upload both:**

   ```bash
   rclone copy my-talk.mp4 r2:jonyen-videos --progress
   rclone copy my-talk.jpg r2:jonyen-videos
   ```

   Check that `https://videos.jonyen.com/my-talk.mp4` plays in a browser.

4. **Add an entry** to `src/components/videos/videos.json`:

   ```json
   [
     {
       "slug": "my-talk",
       "title": "My talk",
       "date": "2026-12-14",
       "duration": "31:05",
       "description": "What it's about. Line breaks are kept.",
       "src": "https://videos.jonyen.com/my-talk.mp4",
       "poster": "https://videos.jonyen.com/my-talk.jpg"
     }
   ]
   ```

   `slug`, `title`, `date` (YYYY-MM-DD) and `src` are required. The slug becomes
   the page URL, so use lowercase letters, digits and hyphens.

5. **Push to `main`.** The deploy workflow builds the site, and the Vite config
   writes a `videos/<slug>/index.html` for each entry so the link works when
   opened directly.

## Unlisted videos

Add `"unlisted": true` to an entry to keep it off the `/videos` list. Its page
still works for anyone who has the link.

This is not private. The repo is public, so `videos.json`, including the slugs
and file URLs of unlisted videos, can be read on GitHub, and anyone with the file
URL can download it. For a video that must stay private, don't put it here.

## Taking a video down

Delete its entry from `videos.json` and push, then delete the files:

```bash
rclone delete r2:jonyen-videos/my-talk.mp4
rclone delete r2:jonyen-videos/my-talk.jpg
```

Cloudflare may keep serving a cached copy for a while; purge
`https://videos.jonyen.com/my-talk.mp4` under Caching, then Configuration, then
Custom Purge to stop it at once.
