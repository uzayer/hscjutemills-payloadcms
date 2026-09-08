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

1. Create the Turso database and R2 bucket, and put their values in `.env`.
2. Generate the first migration from the settled schema, in your own terminal —
   `payload migrate:create` asks an interactive rename-or-create question and hangs
   when its input is piped:

   ```
   pnpm payload migrate:create initial_schema
   ```

   Do this once, from the settled schema, not once per iteration. In development the
   SQLite adapter pushes the schema on connect and no migration is needed at all.
3. Deploy to Vercel with every environment variable set.
4. Seed production content: point `DATABASE_URL` at the Turso database and run
   `pnpm seed`. It is idempotent, so a re-run corrects drift.
5. Create the Site Administrator account at `/admin` on the deployed site.

## Not wired up

- **No transactional email.** Heritage delivered contact-form inquiries through Resend;
  this site has no form — buyers reach the sales desk on WhatsApp or by email — so the
  Resend dependency and adapter were removed. Payload will log password-reset mail to
  the console until an email adapter is configured.
- **No privacy policy or terms of use.** Both routes and their CMS fields exist and
  404 until somebody writes the pages in the admin panel. Nothing was invented for them.
- **No media.** The design carries no photography by intent. Product images are optional
  and every renderer has a path for their absence.
