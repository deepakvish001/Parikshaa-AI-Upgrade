-- Learn content gets its own people (docs/learn/launch/PLAN.md §3, P06; F4 §3.8).
--
-- A content editor writes drafts; a content reviewer reviews, publishes, takes
-- down and exports them. Until now every Learn-content write sat on the exam
-- write permission, so a recruiter could publish to learners (VS6). The roles
-- themselves are enforced in the API (staff-auth.ts); here the tables learn the
-- two names.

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

-- --- a content item's activity (VF35) ----------------------------------------

-- The manager's activity tab reads `target = content:<ns>:<slug>` newest
-- first. On a large audit log this build can take a while and locks writes to
-- the table while it runs: time it on a production-size copy first. When it is
-- over 5 s, build it as an operations step before deploying, outside a
-- transaction:
--   CREATE INDEX CONCURRENTLY IF NOT EXISTS audit_log_target_idx ON audit_log (org_id, target, at DESC);
-- and this statement then finds it and does nothing.
CREATE INDEX IF NOT EXISTS audit_log_target_idx ON audit_log (org_id, target, at DESC);
