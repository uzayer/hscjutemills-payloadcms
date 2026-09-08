# Handoff

Written at the end of the session that built this site, for whoever — or whichever
model — picks it up next. It records the things that are _not_ recoverable by reading
the code: why the odd decisions are odd on purpose, and where the traps are.

Everything here was true at commit `b7103fa`.

## Read these first, in this order

| File                   | What it settles                                                                                                                                             |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reference/index.html` | **The canonical source.** The single-page site the mill's owner wrote. Every figure, address, specification and phrase on this site is transcribed from it. |
| `CONTEXT.md`           | The domain vocabulary. Use these words; the alternatives listed under each are wrong here.                                                                  |
| `AGENTS.md`            | The traps that cost real time: schema push vs. migrations, the SQLite lock, row labels, `rm -rf .next` after seeding.                                       |
| `docs/deployment.md`   | Nothing is provisioned. Order of operations, and the seeding/cache problem.                                                                                 |
| `docs/adr/`            | Why Vercel + Turso + R2, and why development and production share nothing.                                                                                  |

This is a fork of `../heritage-jute-payloadcms` (a different company — Heritage exports
jute, HSC mills it). The Payload schema, admin panel, and infrastructure came across
deliberately unchanged. The entire frontend was rewritten. If something looks like it
belongs to a jute exporter rather than a jute mill, it is probably fork residue: the
`Posts` collection is carried over and unused, and the Resend email adapter was removed.

## About the data — the question that prompted this document

**The database is not in the repository, and the local one is never deployed.**
`hscjutemills-development.db` is gitignored and disposable. Production is a separate
Turso database with nothing in it.

**Yes, you run the seed again against production.** That is the intended mechanism, not
a workaround. `src/seed/data/` is the real home of the content — a transcription of the
reference, committed and reviewable — and `pnpm seed` is the idempotent projection of it
into whatever database `DATABASE_URL` points at. It matches each document on its natural
key (`pageType`, `title`, `name`) and updates in place, so re-running corrects drift
instead of duplicating the catalogue.

Three consequences worth internalising:

1. **Seed before the first Vercel build, not after.** The home page calls
   `requireSitePage('home')`, which throws rather than 404s. A build against an empty
   database fails outright. Full order in `docs/deployment.md`.
2. **Seeding production does not refresh the live site.** Reads go through
   `unstable_cache`; the seeder disables the revalidation hooks, and they would fire in
   your local process anyway. Redeploy after seeding.
3. **The seed overwrites admin-panel edits** to any field it writes. If the mill's owner
   changes copy in `/admin` and someone later re-runs the seed, his edit is gone. Change
   `src/seed/data/`, not the CMS, for anything the seed owns — or accept the admin panel
   as the source of truth and stop seeding. This has not been decided.

Media is the exception to all of the above: there is none. The design carries no
photography by intent, `Products.image` is optional, and every renderer has a path for
its absence. When photos do arrive they are uploaded through `/admin` to R2 and are
_not_ part of the seed. R2 is nevertheless mandatory today — the config throws at boot
on Vercel unless all five `R2_*` variables are set.

## The one design idea the whole site rests on

The reference has two large specification tables. Neither is page content.

`Products.variants` was built on the rule that _every variant of a product carries the
same specification labels_, so a set of them reads as columns. That is exactly the shape
of both tables:

- The **yarn grade table** is the seven variants of _Jute yarn & twine_.
- The **sack chart** is the eleven variants of _both_ sack products, recombined by the
  renderer — in reverse catalogue order, because the reference prints twill before
  hessian while the cards run the other way.

They are joined to the home page **by name and category** in
`src/app/(frontend)/page.tsx` (`SACK_CATEGORY`, `YARN_PRODUCT`). Rename either product
or the category and the table silently empties. This is the most fragile join in the
codebase and the most likely thing a future edit breaks.

`specificationGroups` is the other shape — a dictionary, one product's own properties.
Do not confuse them: groups describe a product, variants enumerate it.

## Deliberate oddities — do not "fix" these

- **The hero stamp duplicates the mill fact sheet, on purpose.** It abbreviates rather
  than repeats: different labels ("Mill" vs "Factory", "Main lines" vs "Products"), a
  different subset, and HS codes that appear nowhere else. Unifying them loses content.
  Facts live on the `Company` global; the stamp lives on the home page.
- **Products carry an explicit `order` field.** The mill's order is not alphabetical —
  sorting by name puts B-Twill before Hessian, which is backwards for this catalogue.
- **`shortDescription` holds the reference's full card paragraph**, not a truncated
  version of it. An earlier attempt to split it into `shortDescription` + `overview`
  silently dropped copy from three of six cards.
- **`/privacy` and `/terms` 404.** The routes and CMS fields exist; nobody has written
  the pages. They 404 rather than 500 by design (`getSitePage` + `notFound()`, not
  `requireSitePage`). Nothing was invented to fill them.
- **There is no contact form.** Buyers reach the sales desk on WhatsApp or by email.
  Resend was removed with the form. Password-reset mail logs to the console until an
  email adapter is configured.

## Frontend conventions

Palette and fonts are Tailwind v4 `@theme` tokens in `src/app/(frontend)/globals.css`,
mapped onto the shadcn token names so the borrowed components inherit them. The
distinctive pieces — dot leaders, fact sheets, the step grid, the tabular tables — are
component-scoped CSS in the same file (`.mill-label`, `.mill-spec`, `.mill-facts`,
`.mill-table`, `.mill-steps`, `.mill-strip`, `.mill-stamp`).

**Layout breaks at 861px, not at Tailwind's `md`/`lg`.** The reference's own breakpoint
is 860px, so there is a custom variant:

```css
@custom-variant wide (@media (width >= 861px));
```

Use `wide:` for anything that mirrors the reference's stacking. The reference's other
breakpoints are 900 (steps 3→2 columns), 760 (nav hidden), 560 (steps 2→1) and 520.
Scoped media queries use `max-width:` to stay boundary-inclusive with it.

Two places where this site deliberately diverges from the reference:

- **A mobile nav exists** (`src/Header/MobileNav.tsx`). The reference just hides its
  links below 760px, which was fine when all three were anchors on one page. Here the
  catalogue is a real route, so hiding it strands a phone.
- **Product grids use `minmax(min(100%,310px),1fr)`.** The reference's plain
  `minmax(310px,1fr)` overflows at 320px — verified, it has the same bug. Ours does not.

Verified at the end of the session: zero horizontal overflow on `/`, `/products` and a
product page at 320, 360, 390, 414, 768, 861, 900 and 1024px.

## Traps

- **`pnpm lint` is broken** — `TypeError: Converting circular structure to JSON` out of
  eslintrc. It fails identically in `heritage-jute-payloadcms`, so it is inherited, not
  introduced. `pnpm exec tsc --noEmit` and `pnpm build` are clean; use those.
- **Stop the dev server before `pnpm seed`.** Both write the same SQLite file. The
  seeder blocks on the lock with no output and no timeout — it looks like a hang.
- **`rm -rf .next` after seeding.** Clearing `.next/cache` alone is not enough; stale
  `unstable_cache` entries survive it.
- **Never point headless Chrome at the default profile.** It crashes the browser the
  person at the keyboard is using. This happened. Always pass an isolated
  `--user-data-dir`, and clean it up afterwards. See `scripts/responsive/README.md`.
- **`--window-size` is not device emulation.** Screenshots taken that way misled this
  session into "fixing" a 390px layout that measured perfectly fine. Use
  `Emulation.setDeviceMetricsOverride` — `scripts/responsive/measure.mjs` does.
- **`payload migrate:create` needs a real TTY.** Its rename-or-create prompt hangs
  forever on piped input. Ask the person to run it in their own terminal.

## Resolved since the first draft of this document

- **Provisioning is done.** GitHub repo (`github.com/uzayer/hscjutemills-payloadcms`,
  public), Turso (`hscjutemills-prod`), R2 (`hscjutemills-media`, on the mill's own
  Cloudflare account, not the developer's), Vercel, and DNS for `hscjutemills.com` are
  all live. `docs/deployment.md` describes the process that was actually followed.
- **Source of truth after launch: the admin panel, not `src/seed/data/`.** The seed ran
  once, before the first deploy, to carry the transcribed reference content across. Do
  not re-run `pnpm seed` against production — it will overwrite whatever the Site
  Administrator has since edited. Treat `src/seed/data/` as historical from here on.
- **No separate Preview environment, on purpose** (see the update to
  `docs/adr/0003`). This is a single-editor, six-product site; Payload's own draft/live
  preview covers pre-publish review without a second Turso database and R2 bucket.
  Preview deployments (a pushed branch, a PR) will fail to build for lack of
  `DATABASE_URL`/`R2_*` — that is accepted, not a bug.

## Open, and nobody has decided

- **Content review.** `src/seed/data/products.ts` is not purely transcribed. The
  reference's card paragraphs, tags and both tables are verbatim, but `overview`,
  `applications`, `buyerChecklist` and `customization` were _derived_ — plausible trade
  copy for a jute mill, never confirmed by the owner. Have him read them in `/admin`
  before treating the copy as final. Everything in `company.ts` and `home.ts` is
  transcribed and can be trusted.
- Privacy policy and terms of use.
- Whether `sales@hscjutemills.com` actually receives mail. The site publishes it.
- Whether to restore a contact form.
