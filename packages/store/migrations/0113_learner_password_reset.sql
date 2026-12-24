-- A learner's forgotten password (audit row 146(1)): the links mailed to set a new one.
--
-- The link's token is random and made when its mail is sent; only its SHA-256 is kept here, so neither this table nor
-- the outbox (which names the row) opens an account. One live link per learner: asking again, using one, or changing
-- the password ends the others. Rows go after a day (api learn-account.ts `sweep`), with the account at once.
--
-- Locks: the foreign keys lock organisations and learners SHARE ROW EXCLUSIVE until the file commits. The table is new.
SET LOCAL lock_timeout = '5s';

CREATE TABLE learner_password_resets (
  org_id       text        NOT NULL REFERENCES organisations (id),
  id           text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  learner_id   text        NOT NULL REFERENCES learners (id),
  requested_at timestamptz NOT NULL,
  -- Both null until the mail is sent.
  token_hash   text        CHECK (token_hash ~ '^[0-9a-f]{64}$'),
  expires_at   timestamptz,
  -- Null while the link may be used.
  ended_at     timestamptz,
  ended_by     text        CHECK (ended_by IN ('used', 'newer', 'password_changed')),
  PRIMARY KEY (org_id, id),
  CHECK ((token_hash IS NULL) = (expires_at IS NULL)),
  CHECK ((ended_at IS NULL) = (ended_by IS NULL))
);
CREATE UNIQUE INDEX learner_password_resets_token_idx ON learner_password_resets (token_hash) WHERE token_hash IS NOT NULL;
CREATE INDEX learner_password_resets_learner_idx ON learner_password_resets (org_id, learner_id, requested_at DESC);
CREATE INDEX learner_password_resets_age_idx ON learner_password_resets (requested_at);
-- Two asks at once cannot leave two links open.
CREATE UNIQUE INDEX learner_password_resets_open_idx ON learner_password_resets (org_id, learner_id) WHERE ended_at IS NULL;

GRANT SELECT, INSERT, UPDATE, DELETE ON learner_password_resets TO parikshaa_app;

-- The server alone reads and writes it, in the organisation's staff scope: no learner's or visitor's scope sees a row.
ALTER TABLE learner_password_resets ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON learner_password_resets AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY learner_password_resets_server ON learner_password_resets
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
