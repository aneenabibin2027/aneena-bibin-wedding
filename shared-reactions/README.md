# Optional shared guest reactions

GitHub Pages cannot persist cross-device counters itself. Use this small Cloudflare Worker and D1 database if you want all visitors' anonymous heart taps to contribute to the same total.

The animated one-heart-per-second component continues independently and does not write to the database. The database stores one anonymous random tap ID per genuine click; it stores no guest contact information or email wishes.

## Configure and deploy

1. Create or sign in to your own Cloudflare account. Review the service plan and quotas before deploying.
2. In a terminal in this directory, authenticate Wrangler:
   ```bash
   npx wrangler login
   npx wrangler d1 create aneena-bibin-reactions
   ```
3. Copy `wrangler.toml.example` to `wrangler.toml`. Paste the database ID from step 2 into `database_id`. Set `ALLOWED_ORIGINS` to the actual origin of your GitHub Pages site (for example `https://YOUR_USERNAME.github.io`, not its repository path; include a custom domain if used). Only add local development origins if required.
4. Initialize the table:
   ```bash
   npx wrangler d1 execute aneena-bibin-reactions --remote --file=./schema.sql
   ```
5. Deploy:
   ```bash
   npx wrangler deploy
   ```
6. Copy your Worker URL (without /reactions) into `loveApiUrl` in the main project's `src/display.config.js`. Rebuild/redeploy the main site.

Cloudflare references:
- https://developers.cloudflare.com/d1/cli-commands/
- https://developers.cloudflare.com/workers/wrangler/commands/

## Verify

Open the invitation in two devices. Tap a heart on each, then wait for the 8-second sync. Both counters should show the time-based component plus the same shared tap total. Refresh and check it persists. Inspect the /reactions GET endpoint to see the stored tap total (not the decorative elapsed-seconds component).

## Public counter considerations

The Worker binds D1 server-side, validates method, payload and origin, batches small requests and deduplicates retries. The browser never has database credentials. CORS is not authentication; a public anonymous reaction counter is susceptible to automated tapping. For a production public site, configure provider-side rate limiting/bot protection and monitor usage and costs. Real D1 deployment was not performed in this source-only update; unit tests use a mock D1 binding.

A guest's taps made before the shared API is enabled remain local to that browser and are not retrospectively collected.
