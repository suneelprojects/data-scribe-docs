# EazyDataFix Content Studio setup

The Content Studio is available at `/admin/content-studio`. It uses Supabase for authentication and durable content storage, OpenAI for structured copy and image generation, Meta's Instagram API for scheduled publishing, and GitHub Actions for automation.

## 1. Apply the database migration

Apply `supabase/migrations/20260815184500_content_studio.sql` to the Supabase project connected to Lovable. The migration adds:

- Articles and editorial status
- Generation history
- Audit history
- Content Studio settings
- Row-level security for public articles

Draft, review and archived content is never included in the public read policy.

For Instagram Studio, also apply:

```text
supabase/migrations/20260816190000_instagram_studio.sql
```

This adds the Instagram draft queue, generation and audit history, service-role-only token storage and settings. Keep the `instagram-media` bucket private. The server creates one-hour signed URLs for admin previews and creates a fresh signed URL immediately before Meta fetches an image for publishing. Signed URLs are not persisted in the database. Browser users cannot query the Instagram tables or credentials directly.

If the managed migration runner rejects the `storage.buckets` statement, create a private bucket named `instagram-media` through the storage dashboard. The application stores server-generated JPEG posts in this bucket.

## 2. Configure Lovable Cloud secrets

Add these server-only values in Lovable Cloud. Never prefix them with `VITE_`.

```text
OPENAI_API_KEY
OPENAI_CONTENT_MODEL=gpt-5.6
OPENAI_IMAGE_MODEL=gpt-image-2
CONTENT_ADMIN_EMAILS=approved-admin@example.com
CONTENT_CRON_SECRET=<a-long-random-value>
SUPABASE_SERVICE_ROLE_KEY=<existing-project-secret>
INSTAGRAM_ACCESS_TOKEN=<generated-long-lived-token>
INSTAGRAM_APP_ID=<instagram-app-id>
INSTAGRAM_APP_SECRET=<instagram-app-secret>
```

`CONTENT_ADMIN_EMAILS` accepts a comma-separated list. The server denies access when this value is empty and never sends the allow-list to the browser.

The browser continues to use the existing public Supabase variables:

```text
VITE_SUPABASE_URL
VITE_SUPABASE_PUBLISHABLE_KEY
SUPABASE_URL
SUPABASE_PUBLISHABLE_KEY
```

## 3. Configure Supabase Auth

Keep email sign-in enabled and add this redirect URL:

```text
https://eazydatafix.com/admin/content-studio
```

Authentication identifies the user. Server-side `CONTENT_ADMIN_EMAILS` authorization decides who can access the studio.

## 4. Enable the schedules

Create a GitHub Actions repository secret named `CONTENT_CRON_SECRET` with the exact same value used in Lovable Cloud. The workflow runs every day at 08:00 Asia/Kolkata and creates two drafts. It does not publish them.

The endpoint is idempotent by India calendar date, so retries do not create a second daily batch.

The Instagram workflow uses the same GitHub `CONTENT_CRON_SECRET`. It calls `/api/cron/instagram-studio-tick` at the four posting times, and the server decides what is due in Asia/Kolkata time, independent of the runner's timezone. The server:

- Publishes four EazyDataFix feature posts every day at 07:00, 12:30, 18:00 and 23:00 IST
- Presents exactly one real EazyDataFix feature per post: a data problem, a short before/after example, the benefit and a call to action to try, install or read the docs at eazydatafix.com
- Picks the feature for each slot from the curated records in `src/lib/instagram-feature-series.ts`, keyed by India calendar date and slot, so consecutive slots cover different features
- Generates the caption and a branded 4:5 feature poster with OpenAI, restricted to the verified facts for that feature
- Publishes the post to `@eazydatafix` automatically, with no review or approval step, and records the Meta permalink
- Creates each date and slot at most once. A retry never generates a second post for the same slot; it only finishes publishing an unpublished one
- Also catches up any earlier slot of the same day that was missed, and publishes any manually Scheduled item that is due
- Verifies and refreshes the long-lived Instagram token server-side

The automated feed does not post generic Python tutorials, quotes or memes. Earlier **Daily Python Learning** posts remain in the history under that label and are never reused.

### Offline fallback

If OpenAI copy is unavailable, the slot uses the curated caption for the same feature. If OpenAI image generation is unavailable, the slot uses the pre-rendered poster for that feature and switches the caption to the same curated record, so the image and caption always describe one feature and one example.

The fallback posters in `src/assets/instagram-fallback/` and the lookup in `src/lib/instagram-fallback-posters.ts` are generated from the feature records. After editing a record, regenerate both and run the checks:

```text
node scripts/generate-instagram-fallback-posters.mjs
bun test scripts/instagram-feature-series.test.ts
```

The generator needs ImageMagick and either `rsvg-convert` or `inkscape`.

## 5. First production check

1. Sign in at `/admin/content-studio` with an approved email.
2. Generate two drafts manually.
3. Open each draft and review Content, SEO, Quality and Preview.
4. Save to recalculate the deterministic scores.
5. Move a passing article to Review, then schedule or publish it.
6. Confirm the article appears under `/blog`, `/sitemap.xml` and `/rss.xml`.

Publication requires an SEO score of at least 70 and a quality score of at least 80.

## 6. First Instagram production check

1. Open the Instagram tab inside `/admin/content-studio`.
2. Click **Verify connection** and confirm the connected account is `@eazydatafix`.
3. Generate one manual draft and wait for its 4:5 image.
4. Edit the hook, caption, hashtags, image prompt and alt text as needed, then save.
5. Check that it reaches a quality score of at least 80.
6. Publish the first post manually and confirm the returned Instagram permalink opens.

For the automatic feature series, dispatch `instagram-content-studio.yml` once after a posting time has passed. Confirm one **EazyDataFix Feature** post exists for each slot already due that day, that each is **Published** with a permalink, and that dispatching again creates no additional posts. An automatic post must reach a quality score of at least 80; otherwise the slot uses the curated copy for the same feature.

Manual drafts stay available for exceptional use: generate a draft, edit it, regenerate its image, publish it now or archive it. Tokens and app secrets are never returned to the browser or written to logs. Private media is exposed only through short-lived signed URLs created by the server.
