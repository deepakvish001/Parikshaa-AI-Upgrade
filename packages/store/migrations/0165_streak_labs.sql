-- A day kept by a lab's activities (docs/learn/DATA-LABS.md; PREP-TRACKER 210): learn_streak_days.way takes 'lab'.
--
-- Safe while the previous API serves: it never writes a 'lab', and one it reads is a day practised like any other.
-- Locks: learn_streak_days is held ACCESS EXCLUSIVE while its check changes (NOT VALID: it only widens the old one, so no
-- row needs reading). No lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

ALTER TABLE learn_streak_days DROP CONSTRAINT learn_streak_days_way_check;
ALTER TABLE learn_streak_days ADD CONSTRAINT learn_streak_days_way_check
  CHECK (way IN ('solve', 'revision', 'quiz', 'lab', 'lesson', 'history')) NOT VALID;
