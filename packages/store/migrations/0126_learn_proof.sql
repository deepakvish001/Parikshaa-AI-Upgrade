-- "Verified" solves and the Pramaan Score (tracker row 188; docs/learn/PROOF-BUILD.md, P2). All of it is behind the
-- Learn feature `verified` (learn_settings, off until staff turn it on); its rules are core proof.ts, its service api
-- learn-proof.ts.
--
-- 1. learn_proof_checks: the questions a learner was asked on their own accepted code, and what they answered. They hold
--    the right answers, so no learner's scope reads this table: the service tells a learner what they may know.
-- 2. learn_proof_solves: the problems whose solve was Verified, with the topic and level as they were then.
-- 3. learn_proof_contests: the proctored contests that gave points.
-- 4. learn_proof_history: every change of the score, only ever added to. The database holds its rules itself: a row starts
--    where the last one ended, stays between 300 and 900, and falls only for a re-check not passed or a confirmed case.
--    Nothing changes a row, and only deleting the account takes rows away.
-- 5. learn_proof_appeals: a learner's appeal of a row, and a person's answer.
-- 6. learn_proof_settings: whether the learner lets companies see it. No row: no.
--
-- Safe while the previous API serves: new tables nobody reads. Locks: organisations, learners and practice_problems are
-- held SHARE ROW EXCLUSIVE for the foreign keys, and no lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

CREATE TABLE learn_proof_checks (
  org_id        text        NOT NULL REFERENCES organisations (id),
  id            text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  learner_id    text        NOT NULL REFERENCES learners (id),
  problem_id    text        NOT NULL,
  -- The accepted submission the questions are about, and its code as it was: the questions name its lines.
  submission_id text        NOT NULL,
  language      text        NOT NULL,
  source        text        NOT NULL CHECK (length(source) <= 262144),
  kind          text        NOT NULL CHECK (kind IN ('verify', 'recheck')),
  -- waiting: for the judge to make the questions. ready: made, not seen. open: being answered. none: no fair question
  -- could be made, which is nobody's failure.
  state         text        NOT NULL CHECK (state IN ('waiting', 'ready', 'open', 'passed', 'failed', 'none')),
  -- [{kind, inputs, line, change, variable, answer}], as api code-questions.ts makes them.
  questions     jsonb       NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(questions) = 'array' AND pg_column_size(questions) <= 65536),
  -- [[…], …]: what the learner answered, a list a question; null until then.
  answers       jsonb       CHECK (answers IS NULL OR (jsonb_typeof(answers) = 'array' AND pg_column_size(answers) <= 65536)),
  right_count   integer     CHECK (right_count >= 0),
  created_at    timestamptz NOT NULL,
  opened_at     timestamptz,
  ends_at       timestamptz,
  finished_at   timestamptz,
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, problem_id) REFERENCES practice_problems (org_id, id),
  CHECK ((opened_at IS NULL) = (ends_at IS NULL)),
  CHECK (ends_at > opened_at),
  CHECK (state NOT IN ('waiting', 'ready') OR opened_at IS NULL),
  CHECK (state NOT IN ('open', 'passed', 'failed') OR opened_at IS NOT NULL),
  CHECK ((state IN ('passed', 'failed', 'none')) = (finished_at IS NOT NULL))
);
-- One at a time: a second start, from another tab or another problem, finds the first.
CREATE UNIQUE INDEX learn_proof_checks_live_idx ON learn_proof_checks (org_id, learner_id) WHERE finished_at IS NULL;
CREATE INDEX learn_proof_checks_mine_idx ON learn_proof_checks (org_id, learner_id, problem_id, created_at DESC);
CREATE INDEX learn_proof_checks_waiting_idx ON learn_proof_checks (created_at) WHERE state = 'waiting';

CREATE TABLE learn_proof_solves (
  org_id        text        NOT NULL REFERENCES organisations (id),
  learner_id    text        NOT NULL REFERENCES learners (id),
  problem_id    text        NOT NULL,
  submission_id text        NOT NULL,
  topic         text        NOT NULL CHECK (length(topic) BETWEEN 1 AND 80),
  level         text        NOT NULL CHECK (level IN ('easy', 'medium', 'hard')),
  -- lapsed: its re-check was not passed. The solve itself stays, as Solved, and may be Verified again.
  state         text        NOT NULL CHECK (state IN ('verified', 'lapsed')),
  verified_at   timestamptz NOT NULL,
  -- When its one later question is due; null once passed, and while lapsed.
  recheck_at    timestamptz,
  rechecked_at  timestamptz,
  PRIMARY KEY (org_id, learner_id, problem_id),
  FOREIGN KEY (org_id, problem_id) REFERENCES practice_problems (org_id, id),
  CHECK (recheck_at IS NULL OR (state = 'verified' AND rechecked_at IS NULL))
);

CREATE TABLE learn_proof_contests (
  org_id     text        NOT NULL,
  learner_id text        NOT NULL REFERENCES learners (id),
  contest_id text        NOT NULL,
  easy       integer     NOT NULL CHECK (easy BETWEEN 0 AND 26),
  medium     integer     NOT NULL CHECK (medium BETWEEN 0 AND 26),
  hard       integer     NOT NULL CHECK (hard BETWEEN 0 AND 26),
  counted_at timestamptz NOT NULL,
  -- The case a person confirmed against it, while it stands: it gives nothing then.
  case_id    text,
  PRIMARY KEY (org_id, learner_id, contest_id),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id)
);

CREATE TABLE learn_proof_history (
  org_id     text        NOT NULL REFERENCES organisations (id),
  learner_id text        NOT NULL REFERENCES learners (id),
  seq        integer     NOT NULL CHECK (seq >= 1),
  at         timestamptz NOT NULL,
  change     integer     NOT NULL,
  before     integer     NOT NULL CHECK (before BETWEEN 300 AND 900),
  after      integer     NOT NULL CHECK (after BETWEEN 300 AND 900),
  cause      text        NOT NULL CHECK (cause IN ('verified', 'recheck_passed', 'recheck_failed', 'contest', 'case_confirmed', 'case_overturned', 'appeal_upheld')),
  -- What it came from: a problem or a contest, by its id and by its title and address as they were.
  ref_kind   text        NOT NULL CHECK (ref_kind IN ('problem', 'contest')),
  ref_id     text        NOT NULL,
  ref_slug   text        NOT NULL,
  ref_title  text        NOT NULL CHECK (length(ref_title) <= 300),
  -- The questions (learn_proof_checks) or the case (integrity_cases) behind it.
  source_id  text,
  PRIMARY KEY (org_id, learner_id, seq),
  CHECK (after = before + change),
  CHECK (change >= 0 OR cause IN ('recheck_failed', 'case_confirmed')),
  CHECK (change <= 0 OR cause NOT IN ('recheck_failed', 'case_confirmed'))
);

CREATE FUNCTION learn_proof_history_rules() RETURNS trigger
  LANGUAGE plpgsql SET search_path = '' AS $$
DECLARE
  last record;
BEGIN
  IF TG_OP = 'DELETE' THEN
    -- An account being deleted (learn-proof-store.ts, LEARN_PROOF_DATA) names whose rows go.
    IF current_setting('parikshaa.proof_erase', true) IS NOT DISTINCT FROM OLD.learner_id THEN
      RETURN OLD;
    END IF;
    RAISE EXCEPTION 'learn_proof_history is append-only; DELETE is not permitted' USING ERRCODE = 'restrict_violation';
  END IF;
  IF TG_OP = 'UPDATE' THEN
    RAISE EXCEPTION 'learn_proof_history is append-only; UPDATE is not permitted' USING ERRCODE = 'restrict_violation';
  END IF;
  SELECT h.seq, h.after INTO last FROM public.learn_proof_history h
   WHERE h.org_id = NEW.org_id AND h.learner_id = NEW.learner_id ORDER BY h.seq DESC LIMIT 1;
  IF NEW.seq <> coalesce(last.seq, 0) + 1 OR NEW.before <> coalesce(last.after, 300) THEN
    RAISE EXCEPTION 'learn_proof_history: row % does not follow the last one', NEW.seq USING ERRCODE = 'restrict_violation';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER learn_proof_history_rules
  BEFORE INSERT OR UPDATE OR DELETE ON learn_proof_history
  FOR EACH ROW EXECUTE FUNCTION learn_proof_history_rules();

CREATE TABLE learn_proof_appeals (
  org_id     text        NOT NULL,
  id         text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  learner_id text        NOT NULL,
  seq        integer     NOT NULL,
  body       text        NOT NULL CHECK (length(body) BETWEEN 20 AND 2000),
  filed_at   timestamptz NOT NULL,
  outcome    text        CHECK (outcome IN ('upheld', 'declined')),
  reason     text        CHECK (length(reason) BETWEEN 1 AND 2000),
  decided_by text,
  decided_at timestamptz,
  PRIMARY KEY (org_id, id),
  -- One a row of the history.
  UNIQUE (org_id, learner_id, seq),
  FOREIGN KEY (org_id, learner_id, seq) REFERENCES learn_proof_history (org_id, learner_id, seq),
  CHECK ((outcome IS NULL) = (decided_at IS NULL) AND (outcome IS NULL) = (decided_by IS NULL) AND (outcome IS NULL) = (reason IS NULL))
);
CREATE INDEX learn_proof_appeals_queue_idx ON learn_proof_appeals (org_id, filed_at) WHERE outcome IS NULL;

CREATE TABLE learn_proof_settings (
  org_id     text        NOT NULL REFERENCES organisations (id),
  learner_id text        NOT NULL REFERENCES learners (id),
  companies  boolean     NOT NULL,
  updated_at timestamptz NOT NULL,
  PRIMARY KEY (org_id, learner_id)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON learn_proof_checks, learn_proof_solves, learn_proof_contests, learn_proof_appeals, learn_proof_settings TO parikshaa_app;
GRANT SELECT, INSERT, DELETE ON learn_proof_history TO parikshaa_app;

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['learn_proof_checks', 'learn_proof_solves', 'learn_proof_contests', 'learn_proof_history', 'learn_proof_appeals', 'learn_proof_settings'] LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format($p$CREATE POLICY tenant_isolation ON %I AS RESTRICTIVE
      USING (org_id = current_setting('parikshaa.org_id', true))
      WITH CHECK (org_id = current_setting('parikshaa.org_id', true))$p$, t);
    EXECUTE format($p$CREATE POLICY %s_staff ON %I
      USING (current_setting('parikshaa.actor', true) = 'staff')
      WITH CHECK (current_setting('parikshaa.actor', true) = 'staff')$p$, t, t);
  END LOOP;
  -- A learner reads their own, but for the questions with their answers; every write goes through the service.
  FOREACH t IN ARRAY ARRAY['learn_proof_solves', 'learn_proof_contests', 'learn_proof_history', 'learn_proof_appeals', 'learn_proof_settings'] LOOP
    EXECUTE format($p$CREATE POLICY %s_own ON %I FOR SELECT
      USING (current_setting('parikshaa.actor', true) = 'learner'
             AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''))$p$, t, t);
  END LOOP;
END $$;
