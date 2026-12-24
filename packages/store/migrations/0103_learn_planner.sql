-- The planner (TUF-PARITY-PLAN §4 TP3; docs/learn/TUF-STUDY-DEC.md §12, §28; Learn owns 0097-0109): a plan made step by
-- step from questions, a goal, subjects with levels, hours and days, laid out as sprints of seven days, days and tasks.
--
-- It grows the study plan of 0019 rather than standing beside it, so a solve, a finished lesson, a focus session, the
-- reminders and an account's deletion reach it as they did. `prep_plans.mode`: 'track' is the plan as it was (one track,
-- its undone tasks moved on by themselves); 'sprints' is the new one (several subjects, so no track of its own; what is
-- missed waits until the learner adjusts the plan or takes a break). Every plan of before is 'track' and works as before.
--
-- learn_planner_settings: the questions, goals, subjects, break rules and words staff keep, one JSON per organisation in
-- the shape of @parikshaa/core learn-planner.ts, checked by the API. No row: the built-in default.
-- learn_plan_drafts: a learner's unfinished wizard, one each; its id is kept on the plan it became, so that sending
-- "create" twice makes one plan.
-- learn_plan_breaks, learn_plan_sprints: the breaks a plan had, and the sprints its learner wrapped up.
--
-- Locks: prep_plans, prep_tasks and prep_focus are held ACCESS EXCLUSIVE while columns are added (constant defaults: no
-- rewrite) and the two new checks scan prep_plans; the index on prep_focus is built in the same transaction. No lock is
-- waited for over 5 s.
SET LOCAL lock_timeout = '5s';

ALTER TABLE prep_plans ALTER COLUMN track_id DROP NOT NULL;
ALTER TABLE prep_plans
  ADD COLUMN mode     text  NOT NULL DEFAULT 'track' CHECK (mode IN ('track', 'sprints')),
  ADD COLUMN name     text  NOT NULL DEFAULT '' CHECK (length(name) <= 120),
  -- The first day of its first sprint, in India.
  ADD COLUMN starts_on date,
  -- The answers and choices it was made from.
  ADD COLUMN setup    jsonb NOT NULL DEFAULT '{}' CHECK (jsonb_typeof(setup) = 'object' AND octet_length(setup::text) <= 20000),
  ADD COLUMN draft_id text  CHECK (draft_id IS NULL OR length(draft_id) BETWEEN 1 AND 80),
  ADD CONSTRAINT prep_plans_mode_ok CHECK ((mode = 'track' AND track_id IS NOT NULL) OR (mode = 'sprints' AND starts_on IS NOT NULL));
CREATE UNIQUE INDEX prep_plans_draft_idx ON prep_plans (org_id, learner_id, draft_id) WHERE draft_id IS NOT NULL;

ALTER TABLE prep_tasks
  -- The module it comes from.
  ADD COLUMN topic text    NOT NULL DEFAULT '' CHECK (length(topic) <= 200),
  -- A question with one answer: never counted as a problem.
  ADD COLUMN quiz  boolean NOT NULL DEFAULT false;

-- When the task bar last heard from an open session: one left open (a closed tab) counts up to then, not until found.
ALTER TABLE prep_focus ADD COLUMN seen_at timestamptz;
CREATE INDEX prep_focus_task_idx ON prep_focus (org_id, learner_id, task_id) WHERE task_id IS NOT NULL;
CREATE INDEX prep_focus_open_idx ON prep_focus (org_id, seen_at) WHERE ended_at IS NULL;

CREATE TABLE learn_planner_settings (
  org_id     text        PRIMARY KEY REFERENCES organisations (id),
  config     jsonb       NOT NULL CHECK (jsonb_typeof(config) = 'object' AND octet_length(config::text) <= 131072),
  version    integer     NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_by text        NOT NULL CHECK (length(updated_by) BETWEEN 1 AND 200),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE learn_plan_drafts (
  org_id     text        NOT NULL REFERENCES organisations (id),
  learner_id text        NOT NULL REFERENCES learners (id),
  id         text        NOT NULL CHECK (length(id) BETWEEN 1 AND 80),
  step       text        NOT NULL CHECK (step IN ('about', 'goal', 'subjects', 'hours', 'known', 'review', 'ready')),
  -- Above the 600,000 bytes a request may send: as text, jsonb puts a space after each comma and colon.
  draft      jsonb       NOT NULL CHECK (jsonb_typeof(draft) = 'object' AND octet_length(draft::text) <= 700000),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, learner_id)
);
CREATE INDEX learn_plan_drafts_age_idx ON learn_plan_drafts (updated_at);

CREATE TABLE learn_plan_breaks (
  org_id     text        NOT NULL REFERENCES organisations (id),
  id         text        NOT NULL,
  learner_id text        NOT NULL REFERENCES learners (id),
  plan_id    text        NOT NULL,
  from_day   date        NOT NULL,
  to_day     date        NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, plan_id) REFERENCES prep_plans (org_id, id) ON DELETE CASCADE,
  -- Ended the day it began, a break holds no day and still counts as one taken.
  CHECK (to_day >= from_day - 1)
);
CREATE INDEX learn_plan_breaks_plan_idx ON learn_plan_breaks (org_id, plan_id, from_day);

CREATE TABLE learn_plan_sprints (
  org_id       text        NOT NULL REFERENCES organisations (id),
  plan_id      text        NOT NULL,
  sprint       integer     NOT NULL CHECK (sprint >= 1),
  learner_id   text        NOT NULL REFERENCES learners (id),
  tasks        integer     NOT NULL CHECK (tasks >= 0),
  spent_minutes   integer  NOT NULL CHECK (spent_minutes >= 0),
  planned_minutes integer  NOT NULL CHECK (planned_minutes >= 0),
  wrapped_at   timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, plan_id, sprint),
  FOREIGN KEY (org_id, plan_id) REFERENCES prep_plans (org_id, id) ON DELETE CASCADE
);

-- --- row-level security -----------------------------------------------------------------

ALTER TABLE learn_planner_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON learn_planner_settings AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY learn_planner_settings_read ON learn_planner_settings FOR SELECT USING (true);
CREATE POLICY learn_planner_settings_staff_insert ON learn_planner_settings FOR INSERT
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
CREATE POLICY learn_planner_settings_staff_update ON learn_planner_settings FOR UPDATE
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
GRANT SELECT, INSERT, UPDATE ON learn_planner_settings TO parikshaa_app;

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['learn_plan_drafts', 'learn_plan_breaks', 'learn_plan_sprints']
  LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format($p$CREATE POLICY tenant_isolation ON %I AS RESTRICTIVE
      USING (org_id = current_setting('parikshaa.org_id', true))
      WITH CHECK (org_id = current_setting('parikshaa.org_id', true))$p$, t);
    EXECUTE format($p$CREATE POLICY %s_staff ON %I
      USING (current_setting('parikshaa.actor', true) = 'staff')
      WITH CHECK (current_setting('parikshaa.actor', true) = 'staff')$p$, t, t);
    EXECUTE format($p$CREATE POLICY %s_own ON %I
      USING (current_setting('parikshaa.actor', true) = 'learner'
             AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''))
      WITH CHECK (current_setting('parikshaa.actor', true) = 'learner'
             AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''))$p$, t, t);
    EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON %I TO parikshaa_app', t);
  END LOOP;
END $$;
