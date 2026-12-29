-- Hire: what a job's round asks of one attempt at its test (docs/HIRE-V2.md §10 M3, M4; docs/hire/lanes/L5.md; tracker row 194).
-- A round names a level of watching and whether AI may be used; the exam it sends stays as it was written. Written once,
-- before the attempt starts, with the level's settings as the candidate agreed to them: a round changed later, or a level
-- that comes to mean more, changes nothing for whoever has begun.
CREATE TABLE hire_attempt_rules (
  org_id     text        NOT NULL,
  attempt_id text        NOT NULL,
  -- NULL: watched as the exam itself says.
  level      text        CHECK (level IN ('secure', 'strict', 'maximum')),
  policy     jsonb       CHECK (policy IS NULL OR (jsonb_typeof(policy) = 'object' AND pg_column_size(policy) <= 2048)),
  ai_rule    text        CHECK (ai_rule IN ('off', 'limited', 'allowed')),
  -- The notice they agreed to said that an AI compares their photos.
  ai_photos  boolean     NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, attempt_id),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id),
  CHECK ((level IS NULL) = (policy IS NULL)),
  CHECK (level IS NOT NULL OR NOT ai_photos)
);
-- The tests being watched now.
CREATE INDEX hire_attempt_rules_watched_idx ON hire_attempt_rules (org_id, created_at) WHERE level IN ('strict', 'maximum');

ALTER TABLE hire_attempt_rules ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON hire_attempt_rules AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY hire_attempt_rules_staff ON hire_attempt_rules
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
-- The attempt's own page is told how it is watched, and never says it.
CREATE POLICY hire_attempt_rules_candidate ON hire_attempt_rules FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'candidate'
         AND attempt_id = current_setting('parikshaa.attempt_id', true));
GRANT SELECT, INSERT, UPDATE ON hire_attempt_rules TO parikshaa_app;
