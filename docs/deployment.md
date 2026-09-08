# Deployment

Nothing is provisioned yet. This repository runs locally against a disposable SQLite
file and Payload's local upload directory; every resource below has to be created
before it can be deployed, and none of Heritage Jute's may be reused.

## What has to exist

| Resource | Notes |
| --- | --- |
| GitHub repository | `git init` has run; there is no remote. |
| Turso database | Suggested name `hscjutemills-prod`. `DATABASE_URL` and `DATABASE_AUTH_TOKEN`. |
| Cloudflare R2 bucket | Media Assets. All five `R2_*` variables are required on Vercel or the config throws at boot. |
| Vercel project | Set every variable in `.env.example` except the local SQLite default. |
| Domain | `hscjutemills.com`, pointed at Vercel. `NEXT_PUBLIC_SERVER_URL` must match it, with no trailing slash. |

See `docs/adr/0001-vercel-turso-r2-platform.md` for why this platform, and
`docs/adr/0003-separate-development-and-production-content-resources.md` for why
development and production do not share a database or a bucket.

## Order of operations

The seed has to reach the production database **before** the first Vercel build, not
after. `src/app/(frontend)/page.tsx` calls `requireSitePage('home')`, which throws rather
than 404s when the page is missing, so a build against an empty database fails outright.

1. Create the GitHub repository and push. There is no remote yet.
2. Create the Turso database and the R2 bucket. R2 is required even though the site
   carries no photography: `src/payload.config.ts` throws at boot on Vercel unless all
   five `R2_*` variables are set. Either create the bucket now, or relax that check.
3. Generate the first migration from the settled schema, in your own terminal —
   `payload migrate:create` asks an interactive rename-or-create question and hangs
   when its input is piped:

   ```
   pnpm payload migrate:create initial_schema
   ```

   Do this once, from the settled schema, not once per iteration. In development the
   SQLite adapter pushes the schema on connect and no migration is needed at all.
   Commit the result — Vercel needs it in the repository.
4. Apply the migration to Turso, and seed it, from your machine. Inline variables beat
   editing `.env`: the seeder loads `dotenv/config`, which does not override variables
   that are already set, so this cannot accidentally hit the development database.

   ```
   DATABASE_URL=libsql://... DATABASE_AUTH_TOKEN=... pnpm migrate
   DATABASE_URL=libsql://... DATABASE_AUTH_TOKEN=... pnpm seed
   ```

5. Create the Vercel project with every environment variable set, and deploy. The build
   reads the database — `generateStaticParams` prerenders the six product pages — so it
   proves the seed landed.
6. Create the Site Administrator account at `/admin` on the deployed site. Payload's
   first-user flow; nothing seeds it, and no email adapter is configured, so do not lose
   the password.
7. Point `hscjutemills.com` at Vercel and set `NEXT_PUBLIC_SERVER_URL` to match, with no
   trailing slash. It feeds CORS, canonical URLs, and the sitemap.

## Re-seeding after the site is live

`pnpm seed` is idempotent — it matches each document on its natural key and updates in
place — so it stays the way to correct content, and re-running it is safe.

What it cannot do is invalidate the deployed site's cache. Every read goes through
`unstable_cache`, and the seeder passes `context: { disableRevalidate: true }` so the
revalidation hooks never fire. Even without that flag they would fire inside your local
Node process, not on Vercel. **After seeding production, redeploy** (an empty commit or
Vercel's redeploy button is enough) or the site keeps serving the previous content.

Editing in the admin panel does not have this problem — those writes run on Vercel and
their hooks invalidate the right tags. The trade-off is the other way round: the next
`pnpm seed` overwrites admin edits to seeded fields.

## Not wired up

- **No transactional email.** Heritage delivered contact-form inquiries through Resend;
  this site has no form — buyers reach the sales desk on WhatsApp or by email — so the
  Resend dependency and adapter were removed. Payload will log password-reset mail to
  the console until an email adapter is configured.
- **No privacy policy or terms of use.** Both routes and their CMS fields exist and
  404 until somebody writes the pages in the admin panel. Nothing was invented for them.
- **No media.** The design carries no photography by intent. Product images are optional
  and every renderer has a path for their absence.
