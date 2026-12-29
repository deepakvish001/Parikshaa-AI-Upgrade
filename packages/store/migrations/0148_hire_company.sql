-- What a company says of itself to candidates, once for all its jobs (docs/HIRE-V2.md §3, the mock's Settings): a line and a
-- logo on its public pages, where replies go and a line for the rejection mail when a job has none of its own, and how long
-- a recorded interview is kept when a job does not say.
CREATE TABLE hire_company (
  org_id         text        PRIMARY KEY REFERENCES organisations (id) ON DELETE CASCADE,
  line           text        NOT NULL DEFAULT '' CHECK (length(line) <= 200),
  reply_to       text        CHECK (length(reply_to) <= 200),
  rejection_line text        NOT NULL DEFAULT '' CHECK (length(rejection_line) <= 500),
  video_days     integer     CHECK (video_days BETWEEN 1 AND 180),
  logo           bytea       CHECK (octet_length(logo) <= 102400),
  logo_mime      text        CHECK (logo_mime IN ('image/png', 'image/jpeg', 'image/webp')),
  logo_at        timestamptz,
  updated_at     timestamptz NOT NULL,
  CHECK ((logo IS NULL) = (logo_mime IS NULL) AND (logo IS NULL) = (logo_at IS NULL))
);
ALTER TABLE hire_company ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON hire_company AS RESTRICTIVE USING (org_id = current_setting('parikshaa.org_id', true)) WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY hire_company_staff ON hire_company USING (current_setting('parikshaa.actor', true) = 'staff') WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
GRANT SELECT, INSERT, UPDATE, DELETE ON hire_company TO parikshaa_app;
