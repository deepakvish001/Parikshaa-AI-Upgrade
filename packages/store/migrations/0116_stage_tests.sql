-- Stage tests (P44, P45; DSA-CP.md §8): the timed tests at the end of a course's stage, and the reserved problems they ask.
--
-- 1. practice_problems.reserved: a problem of a stage test. It is never published: a CHECK holds it, so row-level
--    security keeps it out of every list, search, count and page a learner reads, as any unpublished problem.
-- 2. prep_checkpoints: the tests a course's manifest declares, each with its sets of problems (the first try, then the
--    retakes). Staff's scope alone reads it: a set's problems are told to a learner by the service, in an attempt.
-- 3. prep_checkpoint_attempts: a learner's attempt, with the server's clock and the set as it was when it started.
-- 4. prep_checkpoint_submissions: what was submitted in attempts, apart from practice_submissions, so that no list,
--    count, profile, badge or coin rule of practice ever meets a reserved problem.
--
-- Safe while the previous API serves: a column with a constant default (no rewrite) and new tables.
-- Locks: practice_problems is held ACCESS EXCLUSIVE while the column and its check are added (NOT VALID, so no row is
-- read under the lock, and a constant default cannot break it); organisations, learners and prep_tracks are held SHARE
-- ROW EXCLUSIVE for the new foreign keys. No lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

ALTER TABLE practice_problems ADD COLUMN reserved boolean NOT NULL DEFAULT false;
ALTER TABLE practice_problems ADD CONSTRAINT practice_problems_reserved_hidden CHECK (NOT (reserved AND published)) NOT VALID;

CREATE TABLE prep_checkpoints (
  org_id        text        NOT NULL REFERENCES organisations (id),
  -- The manifest's id (checkpoint-s0): one test keeps it through every import.
  id            text        NOT NULL CHECK (id ~ '^[a-z0-9][a-z0-9-]{0,79}$'),
  track_id      text        NOT NULL,
  -- The module it comes after, by its title as the manifest names it.
  after_module  text        NOT NULL CHECK (length(after_module) BETWEEN 1 AND 160),
  -- The curriculum's stage that module is in (S0); null for a track without a curriculum.
  stage         text        CHECK (length(stage) BETWEEN 1 AND 20),
  -- Its place among the track's tests: by the module it follows, then the manifest's order.
  position      integer     NOT NULL,
  title         text        NOT NULL CHECK (length(title) BETWEEN 1 AND 200),
  text_language text        NOT NULL DEFAULT 'en' CHECK (text_language IN ('en', 'hi-Latn')),
  -- {"hi-Latn": {"title": "…"}}
  translations  jsonb       NOT NULL DEFAULT '{}' CHECK (jsonb_typeof(translations) = 'object'),
  minutes       integer     NOT NULL CHECK (minutes BETWEEN 5 AND 600),
  pass_percent  integer     NOT NULL CHECK (pass_percent BETWEEN 1 AND 100),
  -- [[problem ids of the first try], [of the retake], …]
  sets          jsonb       NOT NULL CHECK (jsonb_typeof(sets) = 'array' AND jsonb_array_length(sets) BETWEEN 1 AND 10),
  updated_at    timestamptz NOT NULL DEFAULT now(),
  -- When the upload whose manifest says so was made: an older one, published after it, does not write over it.
  source_at     timestamptz NOT NULL DEFAULT now(),
  -- Its stage's manifest names it no more: nobody starts it. Kept, as attempts at it stay readable.
  retired_at    timestamptz,
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, track_id) REFERENCES prep_tracks (org_id, id)
);

CREATE TABLE prep_checkpoint_attempts (
  org_id        text        NOT NULL REFERENCES organisations (id),
  id            text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  learner_id    text        NOT NULL REFERENCES learners (id),
  checkpoint_id text        NOT NULL,
  set_index     integer     NOT NULL CHECK (set_index >= 0),
  -- The set and the pass mark as they were at the start: an import in the middle changes no attempt.
  problem_ids   text[]      NOT NULL CHECK (cardinality(problem_ids) BETWEEN 1 AND 60),
  pass_percent  integer     NOT NULL CHECK (pass_percent BETWEEN 1 AND 100),
  started_at    timestamptz NOT NULL,
  ends_at       timestamptz NOT NULL,
  -- Ended by the learner, or by its clock (then ends_at). Null: running, or its clock ran out and nobody has looked since.
  finished_at   timestamptz,
  score         integer     CHECK (score >= 0),
  total         integer     NOT NULL CHECK (total >= 1),
  passed        boolean,
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, checkpoint_id) REFERENCES prep_checkpoints (org_id, id),
  CHECK (ends_at > started_at),
  CHECK (finished_at IS NULL OR (finished_at >= started_at AND finished_at <= ends_at)),
  CHECK ((finished_at IS NULL) = (score IS NULL) AND (score IS NULL) = (passed IS NULL)),
  CHECK (score IS NULL OR score <= total)
);
-- One at a time: a second start, sent twice or from another tab, finds the first.
CREATE UNIQUE INDEX prep_checkpoint_attempts_open_idx ON prep_checkpoint_attempts (org_id, learner_id) WHERE finished_at IS NULL;
CREATE INDEX prep_checkpoint_attempts_mine_idx ON prep_checkpoint_attempts (org_id, learner_id, checkpoint_id, started_at DESC);

CREATE TABLE prep_checkpoint_submissions (
  org_id      text        NOT NULL,
  id          text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  attempt_id  text        NOT NULL,
  learner_id  text        NOT NULL REFERENCES learners (id),
  problem_id  text        NOT NULL,
  language    text,
  answer      text        NOT NULL CHECK (length(answer) <= 262144),
  -- 'pending' from the moment it came in until the judge has given its verdict: one it turned away is judged later.
  status      text        NOT NULL,
  passed      integer     NOT NULL,
  total       integer     NOT NULL,
  time_ms     integer,
  memory_kb   integer,
  -- When it came in, not when the judge had finished: what the clock is held to.
  created_at  timestamptz NOT NULL,
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, attempt_id) REFERENCES prep_checkpoint_attempts (org_id, id) ON DELETE CASCADE,
  FOREIGN KEY (org_id, problem_id) REFERENCES practice_problems (org_id, id)
);
CREATE INDEX prep_checkpoint_submissions_attempt_idx ON prep_checkpoint_submissions (org_id, attempt_id, created_at DESC);
CREATE INDEX prep_checkpoint_submissions_learner_idx ON prep_checkpoint_submissions (org_id, learner_id, created_at);

GRANT SELECT, INSERT, UPDATE, DELETE ON prep_checkpoints, prep_checkpoint_attempts, prep_checkpoint_submissions TO parikshaa_app;

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['prep_checkpoints', 'prep_checkpoint_attempts', 'prep_checkpoint_submissions'] LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format($p$CREATE POLICY tenant_isolation ON %I AS RESTRICTIVE
      USING (org_id = current_setting('parikshaa.org_id', true))
      WITH CHECK (org_id = current_setting('parikshaa.org_id', true))$p$, t);
    EXECUTE format($p$CREATE POLICY %s_staff ON %I
      USING (current_setting('parikshaa.actor', true) = 'staff')
      WITH CHECK (current_setting('parikshaa.actor', true) = 'staff')$p$, t, t);
  END LOOP;
  -- A learner reads their own; every write goes through the service, whose clock it is.
  FOREACH t IN ARRAY ARRAY['prep_checkpoint_attempts', 'prep_checkpoint_submissions'] LOOP
    EXECUTE format($p$CREATE POLICY %s_own ON %I FOR SELECT
      USING (current_setting('parikshaa.actor', true) = 'learner'
             AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''))$p$, t, t);
  END LOOP;
END $$;
