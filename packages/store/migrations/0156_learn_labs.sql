-- Data Labs' engine (docs/learn/DATA-LABS.md DL2; PREP-TRACKER 198): a real table and activities on it, done in a
-- notebook in the learner's browser and checked on the code judge.
--
-- 1. content_items.type takes 'lab' (docs/content/LAB.md).
-- 2. learn_labs: a lab as its card in the list says it. Written when its content is published.
-- 3. learn_lab_versions: the whole of it at each version published, with our answers, the second table and what our
--    answers make of both. No learner policy at all: the service reads it in staff's scope and shapes what a page shows.
-- 4. learn_lab_work: a learner's notebook in a lab, one a lab. It has no clock, and always goes on with the newest version.
-- 5. learn_lab_steps: where they stand in each activity, by its id, which outlives a version.
--
-- Safe while the previous API serves: it never writes a 'lab', and the tables are new. Locks: content_items is held
-- ACCESS EXCLUSIVE while its check changes (NOT VALID: it only widens the old one, so no row needs reading);
-- organisations and learners are held SHARE ROW EXCLUSIVE for the new foreign keys. No lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

ALTER TABLE content_items DROP CONSTRAINT content_items_type_check;
ALTER TABLE content_items ADD CONSTRAINT content_items_type_check
  CHECK (type IN ('dsa-problem', 'sql-problem', 'web-problem', 'mcq', 'lesson', 'project', 'system-design', 'lab')) NOT VALID;

CREATE TABLE learn_labs (
  org_id        text        NOT NULL REFERENCES organisations (id),
  -- The content's slug (lab-mandi-prices).
  id            text        NOT NULL CHECK (id ~ '^lab-[a-z0-9][a-z0-9-]{0,75}$'),
  version       integer     NOT NULL CHECK (version >= 1),
  position      integer     NOT NULL,
  title         text        NOT NULL CHECK (length(title) BETWEEN 1 AND 200),
  summary       text        NOT NULL CHECK (length(summary) BETWEEN 1 AND 600),
  text_language text        NOT NULL DEFAULT 'en' CHECK (text_language IN ('en', 'hi-Latn')),
  -- {"hi-Latn": {"title": "…", "summary": "…"}}
  translations  jsonb       NOT NULL DEFAULT '{}' CHECK (jsonb_typeof(translations) = 'object'),
  subject       text        NOT NULL CHECK (length(subject) BETWEEN 1 AND 30),
  level         text        NOT NULL CHECK (level IN ('L0', 'L1', 'L2', 'L3', 'L4')),
  minutes       integer     NOT NULL CHECK (minutes BETWEEN 5 AND 600),
  -- The ids of its activities, in order.
  activities    text[]      NOT NULL CHECK (cardinality(activities) >= 1),
  -- Staff take a lab off the list here; the learners' work in it stays.
  published     boolean     NOT NULL DEFAULT true,
  updated_at    timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id)
);

CREATE TABLE learn_lab_versions (
  org_id     text        NOT NULL,
  lab_id     text        NOT NULL,
  version    integer     NOT NULL CHECK (version >= 1),
  item       jsonb       NOT NULL CHECK (jsonb_typeof(item) = 'object'),
  -- By activity: {"onion": {"shown": {…}, "other": {…}}} (core lab-check.ts LabValue).
  built      jsonb       NOT NULL CHECK (jsonb_typeof(built) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, lab_id, version),
  FOREIGN KEY (org_id, lab_id) REFERENCES learn_labs (org_id, id)
);

CREATE TABLE learn_lab_work (
  org_id      text        NOT NULL REFERENCES organisations (id),
  learner_id  text        NOT NULL REFERENCES learners (id),
  lab_id      text        NOT NULL,
  -- [{"id": "onion", "source": "…"}, {"id": "c-1", "source": "…", "after": "onion"}]
  cells       jsonb       NOT NULL CHECK (jsonb_typeof(cells) = 'array' AND octet_length(cells::text) <= 1048576),
  -- Goes up with every save: a save from a page that has not seen the last one is refused.
  saves       integer     NOT NULL DEFAULT 0,
  started_at  timestamptz NOT NULL,
  updated_at  timestamptz NOT NULL,
  -- When every activity was right, the first time.
  finished_at timestamptz,
  PRIMARY KEY (org_id, learner_id, lab_id),
  FOREIGN KEY (org_id, lab_id) REFERENCES learn_labs (org_id, id)
);
CREATE INDEX learn_lab_work_lab_idx ON learn_lab_work (org_id, lab_id);

CREATE TABLE learn_lab_steps (
  org_id      text        NOT NULL,
  learner_id  text        NOT NULL,
  lab_id      text        NOT NULL,
  activity_id text        NOT NULL CHECK (length(activity_id) BETWEEN 1 AND 40),
  -- Checks until it was right; those after are not counted.
  tries       integer     NOT NULL DEFAULT 0 CHECK (tries >= 0),
  hints       integer     NOT NULL DEFAULT 0 CHECK (hints BETWEEN 0 AND 10),
  -- When our answer was opened, if it was before theirs was right.
  answer_at   timestamptz,
  right_at    timestamptz,
  updated_at  timestamptz NOT NULL,
  PRIMARY KEY (org_id, learner_id, lab_id, activity_id),
  FOREIGN KEY (org_id, learner_id, lab_id) REFERENCES learn_lab_work (org_id, learner_id, lab_id) ON DELETE CASCADE
);
CREATE INDEX learn_lab_steps_lab_idx ON learn_lab_steps (org_id, lab_id, activity_id);

GRANT SELECT, INSERT, UPDATE, DELETE ON learn_labs, learn_lab_versions, learn_lab_work, learn_lab_steps TO parikshaa_app;

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['learn_labs', 'learn_lab_versions', 'learn_lab_work', 'learn_lab_steps'] LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format($p$CREATE POLICY tenant_isolation ON %I AS RESTRICTIVE
      USING (org_id = current_setting('parikshaa.org_id', true))
      WITH CHECK (org_id = current_setting('parikshaa.org_id', true))$p$, t);
    EXECUTE format($p$CREATE POLICY %s_staff ON %I
      USING (current_setting('parikshaa.actor', true) = 'staff')
      WITH CHECK (current_setting('parikshaa.actor', true) = 'staff')$p$, t, t);
  END LOOP;
  -- A learner reads their own; every write goes through the service, which alone knows what is right.
  FOREACH t IN ARRAY ARRAY['learn_lab_work', 'learn_lab_steps'] LOOP
    EXECUTE format($p$CREATE POLICY %s_own ON %I FOR SELECT
      USING (current_setting('parikshaa.actor', true) = 'learner'
             AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''))$p$, t, t);
  END LOOP;
END $$;

CREATE POLICY learn_labs_shown ON learn_labs FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'learner' AND published);
