-- Learn's settings (TUF-PARITY-PLAN §4 TP0 lane D; Learn owns 0097-0109): what a practice site's Learn shows (each
-- screen on, off or "Soon", their order, which need a signed-in learner, the launch shell) and how its engagement
-- rules count (streak freezes a month, coin rules, the floor under a public count). One row per organisation, the
-- whole setting as JSON in the shape of @parikshaa/core learn-config.ts; the API checks it before saving and reads
-- any stored value through normalizeLearnConfig, so a screen added to Learn later needs no migration. No row: the
-- default, which is exactly what Learn did before (launch mode: Aaj, Courses and Contests).
--
-- Every learner's Learn reads it (GET /practice/:site/learn-config, open), so anyone in the organisation's scope may
-- read it; only staff write it (PUT /practice-admin/learn-config, org:manage, audit logged).
--
-- Locks: a new table; its foreign key takes a SHARE ROW EXCLUSIVE lock on organisations until the file commits (one
-- transaction, migrate.ts): an organisation being created waits, nothing else. No lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

CREATE TABLE learn_settings (
  org_id     text        PRIMARY KEY REFERENCES organisations (id),
  config     jsonb       NOT NULL CHECK (jsonb_typeof(config) = 'object' AND octet_length(config::text) <= 65536),
  -- Bumped by every save: the console's save carries the version it read, so two people saving at once do not
  -- overwrite each other unseen.
  version    integer     NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_by text        NOT NULL CHECK (length(updated_by) BETWEEN 1 AND 200),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE ON learn_settings TO parikshaa_app;

-- Tenant isolation (the 0075 pattern); read in any scope of the organisation, written by staff only.
ALTER TABLE learn_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON learn_settings AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY learn_settings_read ON learn_settings FOR SELECT USING (true);
CREATE POLICY learn_settings_staff_insert ON learn_settings FOR INSERT
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
CREATE POLICY learn_settings_staff_update ON learn_settings FOR UPDATE
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
