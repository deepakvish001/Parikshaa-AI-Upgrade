-- Safe Exam Browser (row 108; docs/HIRE-V2.md §10 M6): which exams open only in it, and each opening of one.

CREATE TABLE exam_safe_browser (
  org_id   text        NOT NULL,
  exam_id  text        NOT NULL,
  required boolean     NOT NULL,
  set_by   text        NOT NULL,
  set_at   timestamptz NOT NULL,
  PRIMARY KEY (org_id, exam_id),
  FOREIGN KEY (org_id, exam_id) REFERENCES exams (org_id, id) ON DELETE CASCADE
);

-- One way in for one candidate: a configuration file made for them alone,
-- so its Configuration Key is theirs alone too. Asked for signed in, or by
-- their invitation; it opens an attempt once.
CREATE TABLE safe_browser_entries (
  org_id         text        NOT NULL,
  id             text        NOT NULL,
  exam_id        text        NOT NULL,
  -- What it opens: an invitation, or an attempt that has begun without one.
  invitation_id  text,
  attempt_id     text,
  -- For a job's test: whose application it is, looked at again when it opens.
  application_id text,
  candidate_id   text,
  config_key     text        NOT NULL,
  created_at     timestamptz NOT NULL,
  expires_at     timestamptz NOT NULL,
  opened_at      timestamptz,
  PRIMARY KEY (org_id, id),
  CHECK (invitation_id IS NOT NULL OR attempt_id IS NOT NULL),
  CHECK ((application_id IS NULL) = (candidate_id IS NULL))
);
CREATE INDEX safe_browser_entries_attempt_idx ON safe_browser_entries (org_id, attempt_id, opened_at DESC) WHERE opened_at IS NOT NULL;
CREATE INDEX safe_browser_entries_old_idx ON safe_browser_entries (org_id, created_at);

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['exam_safe_browser', 'safe_browser_entries'] LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('CREATE POLICY tenant_isolation ON %I AS RESTRICTIVE USING (org_id = current_setting(''parikshaa.org_id'', true)) WITH CHECK (org_id = current_setting(''parikshaa.org_id'', true))', t);
    EXECUTE format('CREATE POLICY %I ON %I USING (current_setting(''parikshaa.actor'', true) = ''staff'') WITH CHECK (current_setting(''parikshaa.actor'', true) = ''staff'')', t || '_staff', t);
    EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON %I TO parikshaa_app', t);
  END LOOP;
END $$;
