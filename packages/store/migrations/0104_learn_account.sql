-- The account area (TUF-PARITY-PLAN §4 TP5; docs/learn/launch/tp-all/SEAM.md, lane E).
--
-- learn_preferences: a learner's choices (theme, reading and code language, editor, tags hidden), so every device
-- follows them. learn_sign_ins: one row per sign-in, written only while the site's `loginHistory` feature is on (off
-- by default until the privacy review), holding the browser and system family and an HMAC of the address with a
-- secret per learner: never the address, the full user agent or a place. Rows go after 90 days, or as soon as the
-- feature is turned off (api learn-account.ts `sweep`). Active sessions themselves stay in learner_sessions (0013).
--
-- staff_users.role: the service desk's three roles (exactly this in 0101, 0102 and 0104; SEAM.md §3).
--
-- Locks: staff_users ACCESS EXCLUSIVE while its few rows are checked; the foreign keys lock organisations and learners
-- SHARE ROW EXCLUSIVE until the file commits.
SET LOCAL lock_timeout = '5s';

ALTER TABLE staff_users DROP CONSTRAINT IF EXISTS staff_users_role_check;
ALTER TABLE staff_users ADD CONSTRAINT staff_users_role_check
  CHECK (role IN ('owner', 'author', 'invigilator', 'reviewer', 'viewer', 'recruiter', 'hiring_manager',
                  'content_editor', 'content_reviewer', 'finance', 'moderator', 'support'));

CREATE TABLE learn_preferences (
  org_id     text        NOT NULL REFERENCES organisations (id),
  learner_id text        NOT NULL REFERENCES learners (id),
  prefs      jsonb       NOT NULL CHECK (jsonb_typeof(prefs) = 'object' AND octet_length(prefs::text) <= 2000),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, learner_id)
);

CREATE TABLE learn_sign_ins (
  org_id       text        NOT NULL REFERENCES organisations (id),
  -- The session's public id: a hash of its token's hash (api learn-account.ts `sessionId`). It opens nothing.
  id           text        NOT NULL CHECK (length(id) BETWEEN 16 AND 64),
  learner_id   text        NOT NULL REFERENCES learners (id),
  method       text        NOT NULL CHECK (method IN ('password', 'google', 'signup')),
  device       text        NOT NULL CHECK (length(device) BETWEEN 1 AND 60),
  network_hash text        NOT NULL CHECK (length(network_hash) BETWEEN 8 AND 64),
  -- Why it ended, when that was not the learner signing out there.
  ended_reason text        CHECK (ended_reason IS NULL OR ended_reason IN ('removed', 'password_changed', 'new_sign_in')),
  created_at   timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id)
);
CREATE INDEX learn_sign_ins_learner ON learn_sign_ins (org_id, learner_id, created_at DESC);
CREATE INDEX learn_sign_ins_age ON learn_sign_ins (created_at);

GRANT SELECT, INSERT, UPDATE, DELETE ON learn_preferences, learn_sign_ins TO parikshaa_app;

ALTER TABLE learn_preferences ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON learn_preferences AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY learn_preferences_staff ON learn_preferences
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
CREATE POLICY learn_preferences_own ON learn_preferences
  USING (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''))
  WITH CHECK (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''));

ALTER TABLE learn_sign_ins ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON learn_sign_ins AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY learn_sign_ins_staff ON learn_sign_ins
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
-- A learner reads their own; the server alone writes (the staff scope).
CREATE POLICY learn_sign_ins_own ON learn_sign_ins FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''));
