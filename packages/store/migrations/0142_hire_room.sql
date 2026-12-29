-- Hire: what is run and said in an applicant's live interview (docs/HIRE-V2.md §10 B25; docs/hire/lanes/L4.md).
--
-- One list for a room, in the order it happened: both sides ask for what came after the last thing they have. The words
-- and what a program printed are sealed with the organisation's records.
CREATE TABLE interview_log (
  org_id       text        NOT NULL,
  interview_id text        NOT NULL,
  seq          integer     NOT NULL CHECK (seq > 0),
  kind         text        NOT NULL CHECK (kind IN ('run', 'message')),
  -- 'applicant', or the member of staff.
  by_id        text        NOT NULL,
  body         text        NOT NULL,
  at           timestamptz NOT NULL,
  PRIMARY KEY (org_id, interview_id, seq),
  FOREIGN KEY (org_id, interview_id) REFERENCES interviews (org_id, id) ON DELETE CASCADE
);

ALTER TABLE interview_log ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON interview_log AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY interview_log_staff ON interview_log
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
GRANT SELECT, INSERT, DELETE ON interview_log TO parikshaa_app;
