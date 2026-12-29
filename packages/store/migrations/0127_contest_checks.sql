-- A proctored contest's own checks (docs/learn/PROOF-BUILD.md, lane P3): an
-- order of the problems and examples of each candidate's own, a faint code on
-- the page, hidden tests that differ between candidates, and questions about
-- one's own accepted code. Each is a switch of the contest (`checks`; what it
-- does not say is off), so every contest there is stays exactly as it was: it
-- has no row in any table here.
--
-- All four tables are staff's alone (the service reads them for a candidate's
-- page and hands out what is theirs). They hold no name and no address:
-- attempt ids, as contest_submissions does. What a candidate answered about
-- their code is sealed under the attempt's data key (attempt_keys) and is gone
-- with it.
--
-- Locks: exam_contests ACCESS EXCLUSIVE for a column with a constant default (no
-- rewrite), and SHARE ROW EXCLUSIVE on it and on attempts for the foreign keys,
-- until the file commits.
SET LOCAL lock_timeout = '5s';

ALTER TABLE exam_contests ADD COLUMN checks jsonb NOT NULL DEFAULT '{}'
  CHECK (jsonb_typeof(checks) = 'object' AND pg_column_size(checks) <= 1024);

-- What one attempt was given: written once, as it enters, and never changed, so a reviewer or an appeal reads what the
-- candidate saw. A part whose switch was off is null.
CREATE TABLE contest_papers (
  org_id      text        NOT NULL,
  contest_id  text        NOT NULL,
  attempt_id  text        NOT NULL,
  -- The page's code (core contest-checks.ts MARK_ALPHABET).
  mark        text        CHECK (mark ~ '^[A-Z0-9]{6}$'),
  -- The problems' letters in this candidate's order.
  letters     text[]      CHECK (cardinality(letters) <= 26),
  -- By letter, the examples' places in this candidate's order; a letter left out: as the problem has them.
  examples    jsonb       CHECK (jsonb_typeof(examples) = 'object' AND pg_column_size(examples) <= 8192),
  -- By letter, which set of hidden tests judges them (contest_own_test_sets.n); a letter left out: the problem's own.
  sets        jsonb       CHECK (jsonb_typeof(sets) = 'object' AND pg_column_size(sets) <= 2048),
  made_at     timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, attempt_id),
  UNIQUE (org_id, contest_id, mark),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id)
);

-- Making a problem's sets, before the lobby opens. `reason`: in staff's words, why there are none or fewer.
CREATE TABLE contest_own_tests (
  org_id      text        NOT NULL,
  contest_id  text        NOT NULL,
  question_id text        NOT NULL CHECK (question_id ~ '^q_[A-Za-z0-9_-]{22}$'),
  state       text        NOT NULL DEFAULT 'waiting' CHECK (state IN ('waiting', 'making', 'ready', 'none')),
  wanted      integer     NOT NULL CHECK (wanted BETWEEN 1 AND 20),
  reason      text        CHECK (length(reason) <= 500),
  -- Who is on it, and when they last said so: a worker that died is replaced.
  claim       text,
  claimed_at  timestamptz,
  tries       integer     NOT NULL DEFAULT 0,
  updated_at  timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, contest_id, question_id),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id)
);

-- A set that passed every check. `tests`: inline (64 KiB at most); `stored`: its reference in storage (test-sets.ts).
CREATE TABLE contest_own_test_sets (
  org_id      text        NOT NULL,
  contest_id  text        NOT NULL,
  question_id text        NOT NULL,
  n           integer     NOT NULL CHECK (n BETWEEN 1 AND 20),
  tests       jsonb       CHECK (jsonb_typeof(tests) = 'array'),
  stored      jsonb       CHECK (jsonb_typeof(stored) = 'object'),
  -- What was measured against the problem's own tests: sizes, and each reference solution's slowest test.
  measured    jsonb       NOT NULL CHECK (jsonb_typeof(measured) = 'object' AND pg_column_size(measured) <= 8192),
  made_at     timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, contest_id, question_id, n),
  FOREIGN KEY (org_id, contest_id, question_id) REFERENCES contest_own_tests (org_id, contest_id, question_id) ON DELETE CASCADE,
  CHECK ((tests IS NULL) <> (stored IS NULL))
);

-- The questions about one's own code, once an attempt.
CREATE TABLE contest_code_rounds (
  org_id      text        NOT NULL,
  contest_id  text        NOT NULL,
  attempt_id  text        NOT NULL,
  -- making: the questions are being worked out. ready: made, not yet shown. open: shown, until due_at. answered, expired:
  -- over. none: no question could be made.
  state       text        NOT NULL DEFAULT 'making' CHECK (state IN ('making', 'ready', 'open', 'answered', 'expired', 'none')),
  letters     text[]      NOT NULL DEFAULT '{}' CHECK (cardinality(letters) <= 10),
  asked       integer     NOT NULL DEFAULT 0 CHECK (asked BETWEEN 0 AND 10),
  -- How many were right, for the reviewer alone; null until answered.
  correct     integer     CHECK (correct >= 0 AND correct <= asked),
  -- The questions, their answers and the candidate's, sealed under the attempt's data key.
  sealed      text        CHECK (length(sealed) <= 400000),
  started_at  timestamptz NOT NULL,
  due_at      timestamptz,
  finished_at timestamptz,
  PRIMARY KEY (org_id, attempt_id),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id),
  CHECK (state NOT IN ('open', 'answered', 'expired') OR (due_at IS NOT NULL AND asked > 0)),
  CHECK ((state = 'answered') = (correct IS NOT NULL))
);
CREATE INDEX contest_code_rounds_contest_idx ON contest_code_rounds (org_id, contest_id);
-- Asked before a practice program runs: whether this learner has questions open now.
CREATE INDEX contest_code_rounds_open_idx ON contest_code_rounds (org_id, attempt_id) WHERE state = 'open';

-- A paper is never changed or removed by the app.
GRANT SELECT, INSERT ON contest_papers TO parikshaa_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON contest_own_tests, contest_own_test_sets TO parikshaa_app;
GRANT SELECT, INSERT, UPDATE ON contest_code_rounds TO parikshaa_app;

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['contest_papers', 'contest_own_tests', 'contest_own_test_sets', 'contest_code_rounds'] LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format($p$CREATE POLICY tenant_isolation ON %I AS RESTRICTIVE
      USING (org_id = current_setting('parikshaa.org_id', true))
      WITH CHECK (org_id = current_setting('parikshaa.org_id', true))$p$, t);
    EXECUTE format($p$CREATE POLICY %s_staff ON %I
      USING (current_setting('parikshaa.actor', true) = 'staff')
      WITH CHECK (current_setting('parikshaa.actor', true) = 'staff')$p$, t, t);
  END LOOP;
END $$;
