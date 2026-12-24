-- The planner (0103): why a task is in a plan. A plan takes in problems asked at the companies its learner aims at; such a
-- task keeps the companies' names as they were when it was planned. Every task of before has none, and stays as it is.
--
-- Locks: prep_tasks is held ACCESS EXCLUSIVE while the column is added (a constant default: no rewrite); its check is
-- added NOT VALID, so no row is read under that lock, and a constant default cannot break it. No lock is waited for
-- over 5 s.
SET LOCAL lock_timeout = '5s';

ALTER TABLE prep_tasks ADD COLUMN asked_by text[] NOT NULL DEFAULT '{}';
ALTER TABLE prep_tasks ADD CONSTRAINT prep_tasks_asked_by_ok CHECK (cardinality(asked_by) <= 10) NOT VALID;
