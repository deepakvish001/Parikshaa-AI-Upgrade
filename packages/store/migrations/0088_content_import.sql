-- Content imported from the repository (launch preview; docs/STAGING.md,
-- "Content import"). The DSA + CP stages in content/launch are imported by
-- packages/api/src/content-import-cli.ts, through the same intake as the
-- console's bulk upload. Each upload now says where it came from, and which
-- runner gates its items get:
--
--   source  console: uploaded in the console. repo: imported from the repository.
--   gates   full: every runner gate. produce: only what publishing needs (tests
--           and expected outputs from the generators and the Python reference);
--           the content lanes' validator ran the rest. Never for a console upload.
--
-- Independent of the planned 0076-0087 (docs/learn/launch/PLAN.md §3): it only
-- adds two columns with constant defaults to content_uploads (0075).
ALTER TABLE content_uploads
  ADD COLUMN source text NOT NULL DEFAULT 'console' CHECK (source IN ('console', 'repo')),
  ADD COLUMN gates  text NOT NULL DEFAULT 'full' CHECK (gates IN ('full', 'produce')),
  ADD CONSTRAINT content_uploads_produce_only_from_repo CHECK (gates = 'full' OR source = 'repo');
