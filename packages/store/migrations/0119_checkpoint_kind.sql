-- Practice contests (DSA-CP.md §10): timed sets a course's manifest declares beside its stage tests, as `checkpoints` of
-- `kind: contest` (CONTENT-FORMAT.md §3). The same rows, attempts and clock as a stage test (0116); a contest is listed
-- on Learn's Contests page instead of at its stage's end, and a stage is a learner's without it.
--
-- Safe while the previous API serves: a column with a constant default (no rewrite). That API writes and reads every row
-- as a test until it is replaced. prep_checkpoints, a small table, is held ACCESS EXCLUSIVE for as long as the check reads it.
SET LOCAL lock_timeout = '5s';

ALTER TABLE prep_checkpoints ADD COLUMN kind text NOT NULL DEFAULT 'test' CHECK (kind IN ('test', 'contest'));
