-- A guardian's refusal stands until the contest's staff say that the learner may ask once more (docs/learn/CONTEST.md §12.2).
--
-- contest_guardian_consents.ask_again_at, ask_again_by: on a refused request, when a member of staff let the learner ask
-- again, and who (a staff_users id, as contest_registrations.disqualified_by). Null: the refusal stands. A request refused
-- before this migration stands too, until staff say otherwise.
--
-- Safe while the previous API serves: it names neither column. Locks: contest_guardian_consents is held ACCESS EXCLUSIVE
-- for the moment the columns are added, with no row written; the check reads its rows, one for each request ever made. No
-- lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

ALTER TABLE contest_guardian_consents
  ADD COLUMN ask_again_at timestamptz,
  ADD COLUMN ask_again_by text,
  ADD CONSTRAINT contest_guardian_consents_ask_again CHECK (ask_again_at IS NULL OR (state = 'refused' AND ask_again_by IS NOT NULL));
