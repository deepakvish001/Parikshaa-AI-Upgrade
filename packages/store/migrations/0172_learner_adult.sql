-- A site only for adults (owner, 1 Jan 2027; docs/learn/launch/PLAN.md R7): India's data law asks for a parent's checked
-- consent before a child's data is kept, and a site that takes nobody under 18 says so and asks.
--
-- 1. practice_sign_in.adults_only: the site's choice, beside how its learners sign in. Off, as every site is today.
-- 2. learners.adult_at: when this learner said "I am 18 or older"; null, they have not been asked. Nothing else of their
--    age is kept.
--
-- Safe while the previous API serves: it names neither column. Locks: both tables are held ACCESS EXCLUSIVE for the
-- moment a column is added, with no row written. No lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

ALTER TABLE practice_sign_in ADD COLUMN adults_only boolean NOT NULL DEFAULT false;
ALTER TABLE learners ADD COLUMN adult_at timestamptz;
