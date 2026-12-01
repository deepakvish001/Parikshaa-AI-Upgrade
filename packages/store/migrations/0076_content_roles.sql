-- Learn content gets its own people (docs/learn/launch/PLAN.md §3, P06; F4 §3.8).
--
-- A content editor writes drafts; a content reviewer reviews, publishes, takes
-- down and exports them. Until now every Learn-content write sat on the exam
-- write permission, so a recruiter could publish to learners (VS6). The roles
-- themselves are enforced in the API (staff-auth.ts); here the tables learn the
-- two names.
--
-- The whole file runs in one transaction, and every lock it takes is held
-- until it commits. The index is built first, so the role tables below are
-- locked (ACCESS EXCLUSIVE) only for the few statements after it: a session
-- lookup or an API key never waits on the index build.

-- --- a content item's activity (VF35) ----------------------------------------

-- The manager's activity tab reads `target = content:<ns>:<slug>` newest
-- first. Building it blocks writes to audit_log while it runs (every audited
-- step waits): about 2.3 s a million rows on one core (OPERATIONS.md, "Before
-- migration 0076"). Where audit_log has more than about 2 million rows, so the
-- build would pass 5 s, build it beforehand as an operations step, outside a
-- transaction, without blocking writes:
--   DROP INDEX CONCURRENTLY IF EXISTS audit_log_target_idx;  -- only if an earlier try stopped half way
--   CREATE INDEX CONCURRENTLY audit_log_target_idx ON audit_log (org_id, target, at DESC);
-- This statement then finds it and does nothing.
CREATE INDEX IF NOT EXISTS audit_log_target_idx ON audit_log (org_id, target, at DESC);

-- A concurrent build that was stopped (a cancel, a timeout, a deadlock) leaves
-- an index of that name marked invalid: never used, still written to. "IF NOT
-- EXISTS" matches the name alone and would take it for done, so refuse here
-- rather than ship without the index the activity tab reads.
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_index i JOIN pg_class c ON c.oid = i.indexrelid
     WHERE i.indrelid = 'audit_log'::regclass AND c.relname = 'audit_log_target_idx' AND NOT i.indisvalid
  ) THEN
    RAISE EXCEPTION 'audit_log_target_idx is invalid: a CREATE INDEX CONCURRENTLY of it did not finish. Run DROP INDEX CONCURRENTLY audit_log_target_idx; then build it again (see this file) and deploy again.';
  END IF;
END
$$;

-- --- roles -------------------------------------------------------------------

ALTER TABLE staff_users DROP CONSTRAINT staff_users_role_check;
ALTER TABLE staff_users ADD CONSTRAINT staff_users_role_check
  CHECK (role IN ('owner', 'author', 'invigilator', 'reviewer', 'viewer', 'recruiter', 'hiring_manager',
                  'content_editor', 'content_reviewer'));
-- An integration may upload and save drafts; reviewing and publishing are a
-- person's decisions, so no key is ever a content reviewer (D31).
ALTER TABLE api_keys DROP CONSTRAINT api_keys_role_check;
ALTER TABLE api_keys ADD CONSTRAINT api_keys_role_check
  CHECK (role IN ('author', 'invigilator', 'reviewer', 'viewer', 'recruiter', 'content_editor'));

-- --- who added an account (VS29) ---------------------------------------------

-- Shown on an approval card ("created by the requester"), not used to refuse:
-- the owner adds every staff account today. Null for accounts made before this
-- migration, by sign-up or by the operator.
ALTER TABLE staff_users ADD COLUMN created_by_id text;

-- --- a session that showed both factors (D32) ---------------------------------

-- Publishing, reviewing, deleting and exporting Learn content need the person
-- to have signed in with their second factor. That is a property of the
-- sign-in, not of the account: a session opened before the factor was set up,
-- or through the organisation's own provider, never showed a code. True when
-- the sign-in checked the password and a code, or when the factor was turned
-- on with both. Sessions already open read false: their holders sign in again
-- to publish. A constant default, so adding it rewrites nothing.
ALTER TABLE staff_sessions ADD COLUMN two_step boolean NOT NULL DEFAULT false;
