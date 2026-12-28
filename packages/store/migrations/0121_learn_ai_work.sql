-- Work with AI (tracker row 175): what a learner has done in it, one row a thing: a drill, the code to read, a lesson, a
-- ticket lab. `state` is where they are in it, as api learn-ai-work.ts keeps it: what they pressed, wrote and asked, and
-- when. The words, code and tests are the API's own files, so `item` is a name in them and not a key here.
--
-- Safe while the previous API serves: a new table nobody reads. Locks: organisations and learners are held SHARE ROW
-- EXCLUSIVE for the foreign keys, and no lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

CREATE TABLE learn_ai_work (
  org_id     text        NOT NULL REFERENCES organisations (id),
  learner_id text        NOT NULL REFERENCES learners (id),
  kind       text        NOT NULL CHECK (kind IN ('drill', 'read', 'lesson', 'lab')),
  item       text        NOT NULL CHECK (item ~ '^[a-z0-9][a-z0-9-]{0,63}$'),
  state      jsonb       NOT NULL CHECK (jsonb_typeof(state) = 'object' AND octet_length(state::text) <= 600000),
  -- When they first finished it; doing it again does not take it back.
  done_at    timestamptz,
  created_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL,
  PRIMARY KEY (org_id, learner_id, kind, item)
);

ALTER TABLE learn_ai_work ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON learn_ai_work AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY learn_ai_work_staff ON learn_ai_work
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
CREATE POLICY learn_ai_work_own ON learn_ai_work
  USING (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''))
  WITH CHECK (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''));
GRANT SELECT, INSERT, UPDATE, DELETE ON learn_ai_work TO parikshaa_app;
