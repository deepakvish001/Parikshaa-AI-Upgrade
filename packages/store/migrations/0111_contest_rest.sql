-- Contests, the rest (TUF-PARITY-PLAN §2 row 73, §4 TP6; docs/learn/launch/tp-all/SEAM.md lane F): one rating for
-- practice and proctored contests, what opens once a contest is over (its problems and editorials), and a past
-- contest taken against its own clock. Uses nothing of 0101 to 0110.
--
-- Rating: prep_ratings (0021) keeps every contest's changes. Until now each was a practice contest's; `proctored` says
-- which table `contest_id` names, and a foreign key holds either. One table, so a learner has one rating, one history
-- and one set of badges whichever kind they took. The app still only adds rows; taking a rating back (a result that
-- changed after a review) goes through contest_rating_undo, and only for the latest rated contest.
--
-- Locks: prep_ratings is rewritten under ACCESS EXCLUSIVE (a row per rated contestant: small); the new tables' foreign
-- keys lock organisations and learners SHARE ROW EXCLUSIVE until the file commits.
SET LOCAL lock_timeout = '5s';

ALTER TABLE prep_ratings ADD COLUMN proctored boolean NOT NULL DEFAULT false;
ALTER TABLE prep_ratings DROP CONSTRAINT IF EXISTS prep_ratings_org_id_contest_id_fkey;
ALTER TABLE prep_ratings
  ADD COLUMN practice_contest_id  text GENERATED ALWAYS AS (CASE WHEN proctored THEN NULL ELSE contest_id END) STORED,
  ADD COLUMN proctored_contest_id text GENERATED ALWAYS AS (CASE WHEN proctored THEN contest_id END) STORED;
ALTER TABLE prep_ratings
  ADD CONSTRAINT prep_ratings_practice_contest_fkey FOREIGN KEY (org_id, practice_contest_id) REFERENCES contests (org_id, id),
  ADD CONSTRAINT prep_ratings_proctored_contest_fkey FOREIGN KEY (org_id, proctored_contest_id) REFERENCES exam_contests (org_id, id);
CREATE INDEX prep_ratings_latest_idx ON prep_ratings (org_id, rated_at DESC);

-- What staff set for contests in Learn; no row: the defaults (@parikshaa/core learn-contests.ts).
CREATE TABLE learn_contest_settings (
  org_id      text        PRIMARY KEY REFERENCES organisations (id),
  title       text        NOT NULL CHECK (length(title) BETWEEN 1 AND 60),
  lede        text        NOT NULL CHECK (length(lede) <= 240),
  auto_rate   boolean     NOT NULL,
  min_field   integer     NOT NULL CHECK (min_field BETWEEN 2 AND 1000),
  -- The first places' coins, in order.
  rank_coins  integer[]   NOT NULL CHECK (cardinality(rank_coins) <= 50),
  version     integer     NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_by  text        NOT NULL CHECK (length(updated_by) BETWEEN 1 AND 200),
  updated_at  timestamptz NOT NULL DEFAULT now()
);

-- What a contest has open once it is over. `contest_id` is exam_contests' for a proctored one, contests' for a practice one.
CREATE TABLE learn_contest_after (
  org_id       text        NOT NULL REFERENCES organisations (id),
  kind         text        NOT NULL CHECK (kind IN ('proctored', 'practice')),
  contest_id   text        NOT NULL CHECK (length(contest_id) BETWEEN 1 AND 80),
  -- The problems and their editorials given to everyone. Null: not yet.
  released_at  timestamptz,
  released_by  text        CHECK (length(released_by) BETWEEN 1 AND 200),
  -- It may be taken again against its clock.
  runs_open    boolean     NOT NULL DEFAULT true,
  -- A proctored contest's rating: when it was worked out, and for how many. Held: staff keep it from being rated.
  rated_at     timestamptz,
  rated_field  integer     CHECK (rated_field >= 0),
  rating_held  boolean     NOT NULL DEFAULT false,
  updated_at   timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, kind, contest_id),
  CHECK ((released_at IS NULL) = (released_by IS NULL)),
  CHECK ((rated_at IS NULL) = (rated_field IS NULL)),
  CHECK (kind = 'proctored' OR (rated_at IS NULL AND NOT rating_held))
);

-- A learner's own run of a past contest. What it came to is worked out from their practice submissions in its time.
CREATE TABLE learn_contest_runs (
  org_id      text        NOT NULL REFERENCES organisations (id),
  id          text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  learner_id  text        NOT NULL REFERENCES learners (id),
  kind        text        NOT NULL CHECK (kind IN ('proctored', 'practice')),
  contest_id  text        NOT NULL CHECK (length(contest_id) BETWEEN 1 AND 80),
  started_at  timestamptz NOT NULL,
  ends_at     timestamptz NOT NULL,
  -- Ended by the learner, or by its clock. Null: under way.
  finished_at timestamptz,
  PRIMARY KEY (org_id, id),
  CHECK (ends_at > started_at),
  CHECK (finished_at IS NULL OR (finished_at >= started_at AND finished_at <= ends_at))
);
-- One at a time, so a submission counts in one run.
CREATE UNIQUE INDEX learn_contest_runs_open_idx ON learn_contest_runs (org_id, learner_id) WHERE finished_at IS NULL;
CREATE INDEX learn_contest_runs_mine_idx ON learn_contest_runs (org_id, learner_id, kind, contest_id, started_at DESC);

-- Which practice question each of a proctored contest's multiple-choice questions was copied from. Its code problems say
-- it in exam_contest_problems; these stand inside the exam alone. While the contest runs, practice, the aptitude sets and
-- the quizzes keep the answer to themselves (contest-store.ts liveSourceProblems).
CREATE TABLE learn_contest_mcq_sources (
  org_id      text NOT NULL,
  contest_id  text NOT NULL,
  question_id text NOT NULL CHECK (length(question_id) BETWEEN 1 AND 120),
  problem_id  text NOT NULL CHECK (length(problem_id) BETWEEN 1 AND 120),
  PRIMARY KEY (org_id, contest_id, question_id),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id)
);

GRANT SELECT, INSERT, UPDATE ON learn_contest_settings, learn_contest_after TO parikshaa_app;
GRANT SELECT, INSERT, DELETE ON learn_contest_mcq_sources TO parikshaa_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON learn_contest_runs TO parikshaa_app;

ALTER TABLE learn_contest_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE learn_contest_after ENABLE ROW LEVEL SECURITY;
ALTER TABLE learn_contest_runs ENABLE ROW LEVEL SECURITY;
ALTER TABLE learn_contest_mcq_sources ENABLE ROW LEVEL SECURITY;

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['learn_contest_settings', 'learn_contest_after', 'learn_contest_runs', 'learn_contest_mcq_sources'] LOOP
    EXECUTE format($p$CREATE POLICY tenant_isolation ON %I AS RESTRICTIVE
      USING (org_id = current_setting('parikshaa.org_id', true))
      WITH CHECK (org_id = current_setting('parikshaa.org_id', true))$p$, t);
    EXECUTE format($p$CREATE POLICY %s_staff ON %I
      USING (current_setting('parikshaa.actor', true) = 'staff')
      WITH CHECK (current_setting('parikshaa.actor', true) = 'staff')$p$, t, t);
  END LOOP;
  FOREACH t IN ARRAY ARRAY['learn_contest_settings', 'learn_contest_after'] LOOP
    EXECUTE format($p$CREATE POLICY %s_learner ON %I FOR SELECT USING (current_setting('parikshaa.actor', true) = 'learner')$p$, t, t);
  END LOOP;
END $$;
-- A learner's runs are theirs alone.
CREATE POLICY learn_contest_runs_own ON learn_contest_runs
  USING (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''))
  WITH CHECK (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''));

-- Take a proctored contest's rating back: only the latest one, so no later rating rests on it. How many rows went, or
-- -1 when a later contest was rated. For the staff scope of the organisation, and nothing else.
CREATE FUNCTION contest_rating_undo(p_org text, p_contest text) RETURNS integer
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp AS $$
DECLARE gone integer;
BEGIN
  IF current_setting('parikshaa.actor', true) IS DISTINCT FROM 'staff' OR current_setting('parikshaa.org_id', true) IS DISTINCT FROM p_org THEN
    RAISE EXCEPTION 'contest_rating_undo: staff of the organisation only';
  END IF;
  PERFORM pg_advisory_xact_lock(hashtext('prep-rating:' || p_org));
  IF EXISTS (SELECT 1 FROM prep_ratings later
              WHERE later.org_id = p_org AND later.contest_id <> p_contest
                AND later.rated_at > (SELECT min(r.rated_at) FROM prep_ratings r WHERE r.org_id = p_org AND r.contest_id = p_contest AND r.proctored)) THEN
    RETURN -1;
  END IF;
  DELETE FROM prep_ratings WHERE org_id = p_org AND contest_id = p_contest AND proctored;
  GET DIAGNOSTICS gone = ROW_COUNT;
  RETURN gone;
END $$;
REVOKE ALL ON FUNCTION contest_rating_undo(text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION contest_rating_undo(text, text) TO parikshaa_app;
