-- A problem's extras on its live row, a learner's like, peer solutions, a company's region and title search (TUF-PARITY-
-- PLAN §4 TP1; Learn owns 0097-0109; docs/learn/launch/tp1/map-problem.md §1.3).
--
-- Extras: the content format already carries a problem's level (L0-L4), every hint rung, its approaches, related
-- problems, topics, patterns and company claims (format v1.2 adds a predict-the-output question, doubts, interview
-- follow-ups, facts and a video), but publishing kept only the first hint: the rest stayed in content_items.item,
-- which holds the latest upload, perhaps a draft newer than the live version (0075), so Learn cannot read it from
-- there without showing what is not published. Publishing now writes them onto the live row, in the shape of
-- @parikshaa/core problem-extras.ts; their Hinglish is translations->'hi-Latn'->'extras' (0079, no change). A problem
-- from before has none ('{}', level null).
--
-- learn_reactions: a learner's like (1) or dislike (-1) of a problem or a lesson, theirs alone to write; the server
-- counts the likes in the staff scope and shows them only above the site's floor (learn-config socialProofFloor).
-- Gone with the learner (PracticeStore.eraseLearner).
--
-- prep_code_shares (0046): a learner may list a share of an accepted submission of theirs for other learners to read
-- (peer solutions, off unless the site turns them on); staff hide one.
--
-- prep_companies.region: the practice page's company panel shows global or Indian companies.
--
-- Search: title search over problems and lessons in both languages ('simple': no stemming, the same for English and
-- Hinglish; no extension needed).
--
-- Locks: practice_problems, prep_code_shares and prep_companies are held ACCESS EXCLUSIVE while a column is added and
-- the new checks scan them (a few thousand rows), and while the two search indexes are built (not CONCURRENTLY:
-- migrate.ts runs a file in one transaction); learn_reactions' foreign keys lock organisations and learners SHARE ROW
-- EXCLUSIVE until the file commits. No lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

ALTER TABLE practice_problems
  ADD COLUMN level  text  CHECK (level IS NULL OR level IN ('L0', 'L1', 'L2', 'L3', 'L4')),
  ADD COLUMN extras jsonb NOT NULL DEFAULT '{}' CHECK (jsonb_typeof(extras) = 'object' AND octet_length(extras::text) <= 200000);

CREATE TABLE learn_reactions (
  org_id     text        NOT NULL REFERENCES organisations (id),
  learner_id text        NOT NULL REFERENCES learners (id),
  kind       text        NOT NULL CHECK (kind IN ('problem', 'lesson')),
  -- The problem's or the lesson's id.
  ref_id     text        NOT NULL CHECK (length(ref_id) BETWEEN 1 AND 200),
  value      smallint    NOT NULL CHECK (value IN (-1, 1)),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, learner_id, kind, ref_id)
);
-- A problem's or a lesson's count.
CREATE INDEX learn_reactions_ref ON learn_reactions (org_id, kind, ref_id);

GRANT SELECT, INSERT, UPDATE, DELETE ON learn_reactions TO parikshaa_app;

ALTER TABLE learn_reactions ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON learn_reactions AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY learn_reactions_staff ON learn_reactions
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
-- A learner writes and reads their own.
CREATE POLICY learn_reactions_own ON learn_reactions
  USING (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''))
  WITH CHECK (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''));

ALTER TABLE prep_code_shares
  ADD COLUMN listed        boolean     NOT NULL DEFAULT false,
  -- The accepted submission a listed share was taken from.
  ADD COLUMN submission_id text        CHECK (submission_id IS NULL OR length(submission_id) BETWEEN 1 AND 200),
  ADD COLUMN hidden_at     timestamptz,
  ADD COLUMN hidden_by     text        CHECK (hidden_by IS NULL OR length(hidden_by) BETWEEN 1 AND 200),
  ADD CONSTRAINT prep_code_shares_listed_ok CHECK (NOT listed OR submission_id IS NOT NULL),
  ADD CONSTRAINT prep_code_shares_hidden_ok CHECK ((hidden_at IS NULL) = (hidden_by IS NULL));
CREATE INDEX prep_code_shares_listed_idx ON prep_code_shares (org_id, problem_id, created_at DESC) WHERE listed AND hidden_at IS NULL;
-- Staff hide one (the server, in the staff scope).
GRANT UPDATE ON prep_code_shares TO parikshaa_app;

ALTER TABLE prep_companies ADD COLUMN region text NOT NULL DEFAULT 'global' CHECK (region IN ('global', 'india'));

CREATE INDEX practice_problems_search_idx ON practice_problems
  USING gin (to_tsvector('simple'::regconfig, title || ' ' || coalesce(translations -> 'hi-Latn' ->> 'title', '')));
CREATE INDEX prep_lessons_search_idx ON prep_lessons
  USING gin (to_tsvector('simple'::regconfig, title || ' ' || coalesce(translations -> 'hi-Latn' ->> 'title', '')));
