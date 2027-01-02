-- Google's own number for the learner who signs in with it (docs/PREP-TRACKER.md 230). An address can pass to somebody
-- else (a college's, a company's); this number never does, so once an account has one, only that Google account opens it.
--
-- learners.google_sub: the `sub` of Google's ID token, kept the first time; null, they have not signed in with Google.
-- Cleared when the account is deleted. One account on a site has it.
--
-- Safe while the previous API serves: it does not name the column. Locks: learners is held ACCESS EXCLUSIVE for the moment
-- the column is added, with no row written, and the index has no row to read but those with a number, which are none yet.
-- No lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

ALTER TABLE learners ADD COLUMN google_sub text;
CREATE UNIQUE INDEX learners_google_sub ON learners (org_id, google_sub) WHERE google_sub IS NOT NULL;
