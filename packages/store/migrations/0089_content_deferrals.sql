-- An item the runner would not take (content-uploads.ts; staging's S2 import,
-- run 46619167377, 1 Dec 2026): its requests failed at every try while the
-- runner went on taking other work. The worker no longer stops at it, so the
-- items behind it are not held up (head-of-line): it puts it off and goes on.
--
--   deferrals   how many looks the runner did not take it at; at the bound
--               (DEFER.looks) the item fails with a runner problem, so its
--               upload finishes with a report.
--   not_before  a pending item is not taken again before this; null for one
--               never put off. A look at which the runner took nothing at all
--               (down, full) puts the item back without either: the runner,
--               not the item, is at fault.
--
-- Independent of the planned 0077-0087 (docs/learn/launch/PLAN.md §3): it only
-- adds two columns with constant defaults to content_upload_items (0075).
ALTER TABLE content_upload_items
  ADD COLUMN deferrals  integer NOT NULL DEFAULT 0 CHECK (deferrals >= 0),
  ADD COLUMN not_before timestamptz;
