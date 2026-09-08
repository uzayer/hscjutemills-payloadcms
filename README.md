# HSC Jute Mills

The B2B marketing website and CMS for Hazrat Shah Chandrapuri (HSC) Jute Mills, a jute
mill in Khulna, Bangladesh. Built with [Payload CMS](https://payloadcms.com) and
[Next.js](https://nextjs.org), so the mill's Site Administrator can manage the product
catalogue and marketing copy from `/admin` without touching code.

This is a fork of Payload's official Website Template, adapted from a sibling project
(`heritage-jute-payloadcms`, a different jute company) with the Payload schema and
infrastructure carried over unchanged and the entire frontend rewritten to match the
mill's own reference site.

**Start here:**

| File | What it covers |
| --- | --- |
| [`HANDOFF.md`](./HANDOFF.md) | Context for picking this project back up: deliberate design decisions, traps, and open questions. |
| [`CONTEXT.md`](./CONTEXT.md) | Domain vocabulary used throughout the codebase. |
| [`AGENTS.md`](./AGENTS.md) | Known gotchas: schema push vs. migrations, SQLite locking, seeding, headless Chrome. |
| [`docs/deployment.md`](./docs/deployment.md) | Provisioning and deploy order of operations. |
| [`docs/adr/`](./docs/adr) | Architecture decisions — why Vercel + Turso + R2. |

## Stack

- **Next.js App Router** + **Payload CMS 3**, served together in one instance.
- **Turso** (managed libSQL/SQLite) as the database, via `@payloadcms/db-sqlite`.
- **Cloudflare R2** for media storage, via `@payloadcms/storage-s3`.
- **Vercel** for hosting.

## Development

1. `cp .env.example .env` and fill in `PAYLOAD_SECRET` (any random string works locally).
2. `pnpm install && pnpm dev`
3. Open `http://localhost:3000/admin` and follow the on-screen instructions to create
   your first admin user.
4. `pnpm seed` populates the database from the transcribed reference content in
   `src/seed/data/`. It's idempotent — safe to re-run after editing that data.

Stop the dev server before running `pnpm seed`; both write to the same local SQLite
file and the seeder will block on the lock with no output. See `AGENTS.md` for this and
other traps.

## Production

See [`docs/deployment.md`](./docs/deployment.md) for the full provisioning checklist and
required order of operations (seed has to reach the database before the first build).

```bash
pnpm build
pnpm start
```
