-- The visuals of published problems and lessons: dry runs, and the one-frame
-- pictures made from data (plan P12; docs/learn/launch/F2-dryrun.md §3.5 with
-- F2-A1 and F2-A3; lane 1F of docs/learn/launch/STAGING-FINISH.md).
--
-- A draft's visuals stay in content_items.built (the gates made them); this
-- table holds the live ones, one row per visual, written when the item is
-- published (visual-store.ts replaceFor). A traced dry run is the solution, so
-- every row is held to a lock: a problem's to its editorial, a lesson's to the
-- lesson (F2-A1). The publish writes them in its own transaction, so a failure
-- here refuses the publish and leaves the previous version live (F2-A3).
--
-- Staff only, as content_items (0075): there is no learner policy, so a
-- learner's scope reads nothing here and a bug in a query cannot leak a locked
-- solution. Learners get a visual through the API, which checks the editorial
-- or lesson lock first and then reads it as the site's staff.
--
-- kind: what the item called it. 'table' is in from the start: S0-S5 has 14
-- table visuals, published as one-frame docs beside the 1,672 traced and 112
-- authored dry runs (STAGING-FINISH §7 item 20). 'statement' is not a lock
-- yet: one-frame statement visuals come later (F2 §6 S8) and carry no code.
--
-- Independent of the other planned migrations (docs/learn/launch/PLAN.md §3):
-- a new table beside 0075's, referring to organisations, practice_problems and
-- prep_lessons only. Staging took 0088 and 0089 first; this one runs after
-- them (migrate.ts applies every file not yet applied, in name order).
--
-- Locks: the two foreign keys take a SHARE ROW EXCLUSIVE lock on
-- practice_problems and prep_lessons until the file commits (one transaction,
-- migrate.ts). Learners' reads go on; a publish waits. No lock is waited for
-- over 5 s: then the file rolls back and the deploy is run again (0079).
SET LOCAL lock_timeout = '5s';

CREATE TABLE content_visuals (
  org_id         text        NOT NULL REFERENCES organisations (id),
  id             text        NOT NULL CHECK (length(id) BETWEEN 1 AND 80),
  -- Its owner: a problem or a lesson, never both.
  problem_id     text,
  lesson_id      text,
  -- The item's own id for it: [[visual:<key>]] in the editorial or a lesson section.
  visual_key     text        NOT NULL CHECK (visual_key ~ '^[a-z0-9-]{1,40}$'),
  -- Which lock opens it (F2-A1): a problem's editorial, or the lesson.
  locked_with    text        NOT NULL CHECK (locked_with IN ('editorial', 'lesson')),
  kind           text        NOT NULL CHECK (kind IN ('dry-run', 'array', 'grid', 'tree', 'graph', 'table')),
  -- trace: built from the reference solution's run (F2 §3.3). authored: written by hand.
  source         text        NOT NULL CHECK (source IN ('trace', 'authored')),
  -- For a screen reader and wherever the doc is not drawn: {"en": "...", "hi-Latn": "..."}.
  alt            jsonb       NOT NULL CONSTRAINT content_visuals_alt_ok CHECK (
                   CASE WHEN jsonb_typeof(alt) = 'object'
                        THEN alt <> '{}'::jsonb
                             AND (alt - ARRAY['en', 'hi-Latn']) = '{}'::jsonb
                             AND (NOT alt ? 'en' OR (jsonb_typeof(alt->'en') = 'string' AND length(alt->>'en') BETWEEN 1 AND 2000))
                             AND (NOT alt ? 'hi-Latn' OR (jsonb_typeof(alt->'hi-Latn') = 'string' AND length(alt->>'hi-Latn') BETWEEN 1 AND 2000))
                        ELSE false END),
  -- The stage's size in its own units, so a page keeps room for it before the doc comes: {"w": n, "h": n}.
  size           jsonb       NOT NULL CONSTRAINT content_visuals_size_ok CHECK (
                   CASE WHEN jsonb_typeof(size) = 'object' AND jsonb_typeof(size->'w') = 'number' AND jsonb_typeof(size->'h') = 'number'
                        THEN (size - ARRAY['w', 'h']) = '{}'::jsonb
                             AND (size->>'w')::numeric > 0 AND (size->>'w')::numeric <= 100000
                             AND (size->>'h')::numeric > 0 AND (size->>'h')::numeric <= 100000
                        ELSE false END),
  -- What the player draws (parikshaa.visual/frames@1), checked at the gate.
  -- `bytes` is its canonical JSON's size; jsonb's own text is a little longer
  -- (a space after each comma and colon), so the backstop here is twice that.
  doc            jsonb       NOT NULL CONSTRAINT content_visuals_doc_ok CHECK (jsonb_typeof(doc) = 'object' AND octet_length(doc::text) <= 524288),
  -- SHA-256 of the canonical doc: the learner routes' ETag.
  hash           text        NOT NULL CHECK (hash ~ '^[0-9a-f]{64}$'),
  bytes          integer     NOT NULL CHECK (bytes BETWEEN 2 AND 262144),
  frames         integer     NOT NULL CHECK (frames BETWEEN 1 AND 20),
  -- The content item and version it was published from.
  item_slug      text        NOT NULL CHECK (item_slug ~ '^[a-z0-9][a-z0-9-]{0,78}[a-z0-9]$'),
  item_version   integer     NOT NULL CHECK (item_version >= 1),
  -- Staff hid it: learners get its alt text only. A new version does not show
  -- it again; only staff do.
  hidden_at      timestamptz,
  hidden_by_id   text        CHECK (length(hidden_by_id) BETWEEN 1 AND 200),
  hidden_by_name text        CHECK (length(hidden_by_name) BETWEEN 1 AND 200),
  hidden_reason  text        CHECK (length(hidden_reason) BETWEEN 1 AND 300),
  updated_at     timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id),
  UNIQUE (org_id, problem_id, visual_key),
  UNIQUE (org_id, lesson_id, visual_key),
  CONSTRAINT content_visuals_one_owner CHECK ((problem_id IS NULL) <> (lesson_id IS NULL)),
  CONSTRAINT content_visuals_lock_of_owner CHECK ((lesson_id IS NOT NULL) = (locked_with = 'lesson')),
  CONSTRAINT content_visuals_hidden_by CHECK (
    (hidden_at IS NULL) = (hidden_by_id IS NULL) AND (hidden_at IS NULL) = (hidden_by_name IS NULL)
    AND (hidden_at IS NOT NULL OR hidden_reason IS NULL)),
  FOREIGN KEY (org_id, problem_id) REFERENCES practice_problems (org_id, id) ON DELETE CASCADE,
  FOREIGN KEY (org_id, lesson_id) REFERENCES prep_lessons (org_id, id) ON DELETE CASCADE
);

-- The 0075 pattern: tenant isolation, and staff only.
ALTER TABLE content_visuals ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON content_visuals AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY content_visuals_staff ON content_visuals
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');

-- DELETE: a new version that no longer has a visual takes its row away.
GRANT SELECT, INSERT, UPDATE, DELETE ON content_visuals TO parikshaa_app;
