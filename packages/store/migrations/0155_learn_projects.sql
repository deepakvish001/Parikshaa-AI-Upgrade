-- Projects (docs/learn/PROJECTS-PLAN.md §6; PREP-TRACKER 197): a small real system a learner builds or mends in a timed
-- run, held to checks for points out of 100.
--
-- 1. learn_projects: a project as its card in the list says it. Written when its content is published.
-- 2. learn_project_versions: the whole of it at each version published: its files, every check, the reference and the
--    wrong answers. No learner policy at all: the service reads it in staff's scope and shapes what a page may show. A
--    run stays on the version it was started on.
-- 3. learn_project_runs: a learner's run, with the server's clock and their files as last saved.
-- 4. learn_project_submissions: what was sent for points, kept from the moment it came in until the judge is done.
-- 5. learn_project_steps: what was done in a run, in order. Only ever added to.
-- 6. learn_project_words: the learner's own answers when they explain their work.
--
-- Safe while the previous API serves: new tables only. Locks: organisations and learners are held SHARE ROW EXCLUSIVE
-- for the new foreign keys; not waited for over 5 s. Numbers 0132 to 0154 are the open Hire branch's (PR 225).
SET LOCAL lock_timeout = '5s';

CREATE TABLE learn_projects (
  org_id        text        NOT NULL REFERENCES organisations (id),
  -- The content's slug (prj-seat-hold).
  id            text        NOT NULL CHECK (id ~ '^prj-[a-z0-9][a-z0-9-]{0,75}$'),
  version       integer     NOT NULL CHECK (version >= 1),
  position      integer     NOT NULL,
  title         text        NOT NULL CHECK (length(title) BETWEEN 1 AND 200),
  summary       text        NOT NULL CHECK (length(summary) BETWEEN 1 AND 600),
  text_language text        NOT NULL DEFAULT 'en' CHECK (text_language IN ('en', 'hi-Latn')),
  -- {"hi-Latn": {"title": "…", "summary": "…"}}
  translations  jsonb       NOT NULL DEFAULT '{}' CHECK (jsonb_typeof(translations) = 'object'),
  kind          text        NOT NULL CHECK (kind IN ('build', 'fix', 'design', 'ai')),
  difficulty    text        NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  minutes       integer     NOT NULL CHECK (minutes BETWEEN 5 AND 600),
  topics        text[]      NOT NULL DEFAULT '{}',
  languages     text[]      NOT NULL CHECK (cardinality(languages) >= 1),
  -- Staff take a project off the list here; runs of it stay as they are.
  published     boolean     NOT NULL DEFAULT true,
  updated_at    timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id)
);

CREATE TABLE learn_project_versions (
  org_id     text        NOT NULL,
  project_id text        NOT NULL,
  version    integer     NOT NULL CHECK (version >= 1),
  item       jsonb       NOT NULL CHECK (jsonb_typeof(item) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, project_id, version),
  FOREIGN KEY (org_id, project_id) REFERENCES learn_projects (org_id, id)
);

CREATE TABLE learn_project_runs (
  org_id       text        NOT NULL REFERENCES organisations (id),
  id           text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  learner_id   text        NOT NULL REFERENCES learners (id),
  project_id   text        NOT NULL,
  version      integer     NOT NULL,
  language     text        NOT NULL CHECK (length(language) BETWEEN 1 AND 20),
  started_at   timestamptz NOT NULL,
  ends_at      timestamptz NOT NULL,
  -- How many times the learner has added time.
  extended     integer     NOT NULL DEFAULT 0 CHECK (extended BETWEEN 0 AND 3),
  -- When its clock stopped: the learner ended it, or it ran out (then ends_at). Null: running, or nobody has looked since.
  finished_at  timestamptz,
  -- Nothing more is done in it. A run whose clock ran out stays open to go on without one.
  closed_at    timestamptz,
  -- The files the learner may change, as last saved: {"seats.js": "…"}.
  files        jsonb       NOT NULL CHECK (jsonb_typeof(files) = 'object' AND octet_length(files::text) <= 1048576),
  -- Goes up with every save: a save from a page that has not seen the last one is refused.
  saves        integer     NOT NULL DEFAULT 0,
  -- When the learner first opened our answer. What they submit after that, in any run of the project, is marked.
  reference_at timestamptz,
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, project_id, version) REFERENCES learn_project_versions (org_id, project_id, version),
  CHECK (ends_at > started_at),
  CHECK (finished_at IS NULL OR (finished_at >= started_at AND finished_at <= ends_at)),
  CHECK (closed_at IS NULL OR finished_at IS NOT NULL)
);
-- One clock at a time: a second start, sent twice or from another tab, finds the first.
CREATE UNIQUE INDEX learn_project_runs_open_idx ON learn_project_runs (org_id, learner_id) WHERE finished_at IS NULL;
CREATE INDEX learn_project_runs_mine_idx ON learn_project_runs (org_id, learner_id, started_at DESC);
CREATE INDEX learn_project_runs_project_idx ON learn_project_runs (org_id, project_id, version);
CREATE INDEX learn_project_runs_clock_idx ON learn_project_runs (org_id, ends_at) WHERE finished_at IS NULL;

CREATE TABLE learn_project_submissions (
  org_id          text        NOT NULL,
  id              text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  run_id          text        NOT NULL,
  learner_id      text        NOT NULL REFERENCES learners (id),
  -- When it came in, not when the judge had finished: what the clock is held to.
  created_at      timestamptz NOT NULL,
  sent_by         text        NOT NULL CHECK (sent_by IN ('learner', 'clock')),
  files           jsonb       NOT NULL CHECK (jsonb_typeof(files) = 'object' AND octet_length(files::text) <= 1048576),
  late            boolean     NOT NULL DEFAULT false,
  after_reference boolean     NOT NULL DEFAULT false,
  -- 'pending' from the moment it came in until it is judged: one the judge had no room for is judged later.
  status          text        NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'judged')),
  -- When a server took it to the judge: another takes it only once that is long ago.
  claimed_at      timestamptz,
  points          integer     CHECK (points BETWEEN 0 AND 100),
  -- [{"id": "all-free", "status": "passed", "said": "…"}]: `said` for a check that is shown, never for a hidden one.
  checks          jsonb       NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(checks) = 'array'),
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, run_id) REFERENCES learn_project_runs (org_id, id) ON DELETE CASCADE,
  CHECK ((status = 'judged') = (points IS NOT NULL))
);
CREATE INDEX learn_project_submissions_run_idx ON learn_project_submissions (org_id, run_id, created_at DESC);
CREATE INDEX learn_project_submissions_learner_idx ON learn_project_submissions (org_id, learner_id, created_at);
CREATE INDEX learn_project_submissions_pending_idx ON learn_project_submissions (org_id, created_at) WHERE status = 'pending';

CREATE TABLE learn_project_steps (
  org_id     text        NOT NULL,
  run_id     text        NOT NULL,
  n          bigint      GENERATED ALWAYS AS IDENTITY,
  learner_id text        NOT NULL REFERENCES learners (id),
  at         timestamptz NOT NULL,
  kind       text        NOT NULL CHECK (length(kind) BETWEEN 1 AND 30),
  detail     jsonb       NOT NULL DEFAULT '{}' CHECK (jsonb_typeof(detail) = 'object' AND octet_length(detail::text) <= 4096),
  PRIMARY KEY (org_id, run_id, n),
  FOREIGN KEY (org_id, run_id) REFERENCES learn_project_runs (org_id, id) ON DELETE CASCADE
);
CREATE INDEX learn_project_steps_learner_idx ON learn_project_steps (org_id, learner_id);

CREATE TABLE learn_project_words (
  org_id     text        NOT NULL,
  run_id     text        NOT NULL,
  -- Which of the project's questions, from 0.
  question   integer     NOT NULL CHECK (question BETWEEN 0 AND 20),
  learner_id text        NOT NULL REFERENCES learners (id),
  answer     text        NOT NULL CHECK (length(answer) BETWEEN 1 AND 4000),
  -- Held against a good answer, by the learner: 0 it was in mine, 1 partly, 2 not.
  mark       integer     CHECK (mark BETWEEN 0 AND 2),
  updated_at timestamptz NOT NULL,
  PRIMARY KEY (org_id, run_id, question),
  FOREIGN KEY (org_id, run_id) REFERENCES learn_project_runs (org_id, id) ON DELETE CASCADE
);
CREATE INDEX learn_project_words_learner_idx ON learn_project_words (org_id, learner_id);

GRANT SELECT, INSERT, UPDATE, DELETE ON learn_projects, learn_project_versions, learn_project_runs, learn_project_submissions, learn_project_words TO parikshaa_app;
-- Only added to; an account's own go with its runs (ON DELETE CASCADE).
GRANT SELECT, INSERT ON learn_project_steps TO parikshaa_app;

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['learn_projects', 'learn_project_versions', 'learn_project_runs', 'learn_project_submissions', 'learn_project_steps', 'learn_project_words'] LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format($p$CREATE POLICY tenant_isolation ON %I AS RESTRICTIVE
      USING (org_id = current_setting('parikshaa.org_id', true))
      WITH CHECK (org_id = current_setting('parikshaa.org_id', true))$p$, t);
    EXECUTE format($p$CREATE POLICY %s_staff ON %I
      USING (current_setting('parikshaa.actor', true) = 'staff')
      WITH CHECK (current_setting('parikshaa.actor', true) = 'staff')$p$, t, t);
  END LOOP;
  -- A learner reads their own; every write goes through the service, whose clock it is.
  FOREACH t IN ARRAY ARRAY['learn_project_runs', 'learn_project_submissions', 'learn_project_steps', 'learn_project_words'] LOOP
    EXECUTE format($p$CREATE POLICY %s_own ON %I FOR SELECT
      USING (current_setting('parikshaa.actor', true) = 'learner'
             AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''))$p$, t, t);
  END LOOP;
END $$;

CREATE POLICY learn_projects_shown ON learn_projects FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'learner' AND published);
