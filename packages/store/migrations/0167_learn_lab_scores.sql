-- Scores in Data Labs (docs/learn/DATA-LABS.md §4c; PREP-TRACKER 213): a learner's best score in a lab's scored activity.
--
-- score_key names what it was scored on (the answers, the metric, the tables): a score on another version's is no longer
-- compared. seen_at is when our answer was opened at all, right or not: a score after it is not kept.
--
-- Safe while the previous API serves: it neither reads nor writes these. Locks: learn_lab_steps is held ACCESS EXCLUSIVE
-- for the moment the columns are added (no default, so no row is written). No lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

ALTER TABLE learn_lab_steps
  ADD COLUMN score     double precision,
  ADD COLUMN score_key text CHECK (length(score_key) BETWEEN 1 AND 64),
  ADD COLUMN score_at  timestamptz,
  ADD COLUMN seen_at   timestamptz;
