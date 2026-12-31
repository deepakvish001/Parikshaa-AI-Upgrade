-- Sahayak in a project's workspace (docs/learn/PROJECTS-PLAN.md §7): what a learner asked in a run, what came back, and
-- what they said to each change it proposed. One row for a message and its answer. A proposed change stands here alone
-- until the learner accepts it; only then is it put into the run's files.
--
-- Only adds: a table, and a mark on submissions that is false for all there are.

CREATE TABLE learn_project_asks (
  org_id         text        NOT NULL,
  run_id         text        NOT NULL,
  -- 1, 2, … in its run.
  n              integer     NOT NULL CHECK (n >= 1),
  learner_id     text        NOT NULL REFERENCES learners (id),
  asked_at       timestamptz NOT NULL,
  ask            text        NOT NULL CHECK (length(ask) BETWEEN 1 AND 2000),
  -- 'failed': no answer came. It is not counted against the learner's messages; what it cost is.
  state          text        NOT NULL DEFAULT 'working' CHECK (state IN ('working', 'answered', 'failed')),
  answered_at    timestamptz,
  answer         text        NOT NULL DEFAULT '' CHECK (length(answer) <= 12000),
  -- What it did on the way: [{"did": "read", "what": "seats.js"}, {"did": "run", "passed": 3, "of": 5}].
  looked         jsonb       NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(looked) = 'array' AND octet_length(looked::text) <= 20000),
  -- {"path": "seats.js", "edits": [{"find": "…", "replace": "…"}], "why": "…"}
  change         jsonb       CHECK (jsonb_typeof(change) = 'object' AND octet_length(change::text) <= 400000),
  said           text        CHECK (said IN ('accepted', 'rejected')),
  -- The learner's own line.
  reason         text        CHECK (length(reason) BETWEEN 1 AND 300),
  said_at        timestamptz,
  model          text        NOT NULL CHECK (length(model) BETWEEN 1 AND 80),
  -- What its calls cost, in millionths of a dollar: the most a run and a day may cost is held to this.
  cost_micro_usd bigint      NOT NULL DEFAULT 0 CHECK (cost_micro_usd >= 0),
  PRIMARY KEY (org_id, run_id, n),
  FOREIGN KEY (org_id, run_id) REFERENCES learn_project_runs (org_id, id) ON DELETE CASCADE,
  CHECK ((state = 'working') = (answered_at IS NULL)),
  CHECK (change IS NULL OR state = 'answered'),
  CHECK (said IS NULL OR change IS NOT NULL),
  CHECK ((said IS NULL) = (reason IS NULL) AND (said IS NULL) = (said_at IS NULL))
);
-- One at a time in a run.
CREATE UNIQUE INDEX learn_project_asks_working_idx ON learn_project_asks (org_id, run_id) WHERE state = 'working';
CREATE INDEX learn_project_asks_learner_idx ON learn_project_asks (org_id, learner_id, asked_at);

-- Sent after Sahayak had answered in its run.
ALTER TABLE learn_project_submissions ADD COLUMN with_ai boolean NOT NULL DEFAULT false;

GRANT SELECT, INSERT, UPDATE, DELETE ON learn_project_asks TO parikshaa_app;
ALTER TABLE learn_project_asks ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON learn_project_asks AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY learn_project_asks_staff ON learn_project_asks
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
-- A learner reads their own; every write goes through the service, which holds the limits.
CREATE POLICY learn_project_asks_own ON learn_project_asks FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''));
