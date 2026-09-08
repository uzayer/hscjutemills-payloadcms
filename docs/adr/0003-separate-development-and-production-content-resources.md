# Separate development and production content resources

Development uses a disposable local SQLite file, separate from production. This prevents local experiments from modifying the Site Administrator's live Products, Posts, or Media Assets.

**Update, at launch:** Vercel Preview deployments were originally meant to get their own dedicated Turso database and R2 bucket too, on the same reasoning. Decided against it — this is a single-editor, six-product site, and Payload's own draft/live preview already covers "see a change before it's public" without needing a second infrastructure stack. Preview deployments (a pushed branch, a PR) are not provisioned and will fail to build for lack of `DATABASE_URL`/`R2_*`; that's accepted, not a bug. Revisit only if this project grows a second editor or a real review workflow.
