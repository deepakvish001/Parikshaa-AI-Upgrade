-- Hire: more than one problem in a live interview, and tests that the company gives with one (docs/HIRE-V2.md §10 B25;
-- docs/hire/lanes/L4.md). The first problem's words and code stay on the interview itself, as for any other: its row here
-- has its tests alone. Words, code and tests are sealed with the organisation's records.
CREATE TABLE interview_problems (
  org_id          text        NOT NULL,
  interview_id    text        NOT NULL,
  n               integer     NOT NULL CHECK (n BETWEEN 1 AND 5),
  problem         text,
  language        text        CHECK (char_length(language) <= 20),
  code            text,
  code_updated_at timestamptz,
  tests           text,
  PRIMARY KEY (org_id, interview_id, n),
  FOREIGN KEY (org_id, interview_id) REFERENCES interviews (org_id, id) ON DELETE CASCADE,
  CHECK ((n = 1) = (problem IS NULL)),
  CHECK (n > 1 OR (code IS NULL AND language IS NULL))
);

ALTER TABLE interview_problems ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON interview_problems AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY interview_problems_staff ON interview_problems
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
GRANT SELECT, INSERT, UPDATE, DELETE ON interview_problems TO parikshaa_app;
