-- Several plans a learner, a week with its own time for each day, days that are not like the others (holidays, exams, a
-- long weekend), and the history of what changed a plan, with the way back (docs/learn/mock-v7, rounds 4 and 6).
--
-- One plan stays the open one: `status = 'active'`, still one a learner by 0019's index, so everything that reads "the
-- plan" (Today, reminders, the task bar, a sprint's quiz) reads that one, as before. `kept` marks a plan that is not open
-- and is still in the learner's list; opening one swaps the two. A plan set aside before this has `kept` false and stays
-- out of the list: some of them were stopped on purpose, and nothing says which.
--
-- prep_plans.day_minutes: seven numbers, Sunday first, 0 for a day off, for a week that `daily_minutes`,
-- `weekend_minutes` and `off_days` cannot say; those three keep the nearest to it, for what reads only them.
-- prep_plans.spans: [{"from", "to", "minutes", "kind", "reason"}], days with a time of their own; the last one that
-- covers a day counts. Checked by the API.
-- learn_plan_changes: what changed a plan, newest last. `undo` holds the days, the settings and the breaks as they were
-- before it, until later changes push it out; the last change alone can be taken back, and its row goes with it.
--
-- Safe while the previous API serves: columns with a constant default (no rewrite) and a new table. What the previous
-- API sets aside meanwhile is simply not in the list.
-- Locks: prep_plans is held ACCESS EXCLUSIVE while the columns and their checks are added (NOT VALID, so no row is read
-- under the lock, and a constant default cannot break them); organisations, learners and prep_plans are held SHARE ROW
-- EXCLUSIVE for the new foreign keys. No lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

ALTER TABLE prep_plans
  ADD COLUMN kept        boolean NOT NULL DEFAULT false,
  ADD COLUMN day_minutes integer[],
  ADD COLUMN spans       jsonb   NOT NULL DEFAULT '[]';
ALTER TABLE prep_plans
  ADD CONSTRAINT prep_plans_kept_ok CHECK (NOT kept OR status = 'archived') NOT VALID,
  ADD CONSTRAINT prep_plans_day_minutes_ok CHECK (day_minutes IS NULL OR (cardinality(day_minutes) = 7 AND 0 <= ALL (day_minutes) AND 720 >= ALL (day_minutes) AND 0 < ANY (day_minutes))) NOT VALID,
  ADD CONSTRAINT prep_plans_spans_ok CHECK (jsonb_typeof(spans) = 'array' AND octet_length(spans::text) <= 20000) NOT VALID;

CREATE TABLE learn_plan_changes (
  org_id       text        NOT NULL REFERENCES organisations (id),
  id           text        NOT NULL CHECK (length(id) BETWEEN 1 AND 80),
  plan_id      text        NOT NULL,
  learner_id   text        NOT NULL REFERENCES learners (id),
  -- The order they were made in, within a plan: two may share a moment.
  n            integer     NOT NULL CHECK (n >= 1),
  kind         text        NOT NULL CHECK (kind IN ('off', 'exam', 'free', 'time', 'move', 'order', 'break', 'resume')),
  -- What it was: a span, a week's time, or a task and its new day.
  info         jsonb       NOT NULL DEFAULT '{}' CHECK (jsonb_typeof(info) = 'object' AND octet_length(info::text) <= 4000),
  -- Open tasks that changed their day, and the plan's last day before and after.
  moved        integer     NOT NULL CHECK (moved >= 0),
  last_day_was date        NOT NULL,
  last_day     date        NOT NULL,
  undo         jsonb       CHECK (undo IS NULL OR jsonb_typeof(undo) = 'object'),
  created_at   timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id),
  UNIQUE (org_id, plan_id, n),
  FOREIGN KEY (org_id, plan_id) REFERENCES prep_plans (org_id, id) ON DELETE CASCADE
);

ALTER TABLE learn_plan_changes ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON learn_plan_changes AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY learn_plan_changes_staff ON learn_plan_changes
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
CREATE POLICY learn_plan_changes_own ON learn_plan_changes
  USING (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''))
  WITH CHECK (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''));
GRANT SELECT, INSERT, UPDATE, DELETE ON learn_plan_changes TO parikshaa_app;
