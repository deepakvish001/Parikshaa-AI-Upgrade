-- Code Studio's first part (docs/learn/WEB-STUDIO.md): web problems, and a learner's unfinished code kept with their account.
--
-- 1. content_items.type takes 'web-problem' (docs/content/WEB-PROBLEM.md). A web problem is published as any problem is, a
--    row of practice_problems whose question is a code question in the language `web`.
-- 2. The switch `webStudio` of learn_settings (features; off until staff turn it on) is held here too: while it is off, a
--    learner's scope reads no web problem, in any list, count, search or page, whichever query asks. It is read once a
--    query (an uncorrelated subquery), beside `question_language`, a column of its own since 0107, so no question is
--    unpacked for it. Staff read every problem, as before.
-- 3. learn_code_drafts: the code a learner has open on a problem, one a problem, theirs alone.
--
-- Safe while the previous API serves: it never writes a 'web-problem', and has no web problem to miss.
-- Locks: content_items and practice_problems are held ACCESS EXCLUSIVE while a check and a policy are changed (the check
-- NOT VALID: it only widens the old one, so no row needs reading); organisations, learners and practice_problems are held
-- SHARE ROW EXCLUSIVE for the new foreign keys. No lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

ALTER TABLE content_items DROP CONSTRAINT content_items_type_check;
ALTER TABLE content_items ADD CONSTRAINT content_items_type_check
  CHECK (type IN ('dsa-problem', 'sql-problem', 'web-problem', 'mcq', 'lesson', 'project', 'system-design')) NOT VALID;

CREATE POLICY practice_problems_web_switch ON practice_problems AS RESTRICTIVE FOR SELECT
  USING (question_language IS DISTINCT FROM 'web'
         OR current_setting('parikshaa.actor', true) IS DISTINCT FROM 'learner'
         OR (SELECT s.config -> 'features' ->> 'webStudio' = 'true' FROM learn_settings s
              WHERE s.org_id = current_setting('parikshaa.org_id', true)));

CREATE TABLE learn_code_drafts (
  org_id     text        NOT NULL REFERENCES organisations (id),
  learner_id text        NOT NULL REFERENCES learners (id),
  problem_id text        NOT NULL,
  -- As a submission's answer: the source, or a web problem's files as JSON.
  source     text        NOT NULL CHECK (length(source) <= 262144),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, learner_id, problem_id),
  FOREIGN KEY (org_id, problem_id) REFERENCES practice_problems (org_id, id) ON DELETE CASCADE
);

ALTER TABLE learn_code_drafts ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON learn_code_drafts AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY learn_code_drafts_staff ON learn_code_drafts
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
CREATE POLICY learn_code_drafts_own ON learn_code_drafts
  USING (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''))
  WITH CHECK (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''));
GRANT SELECT, INSERT, UPDATE, DELETE ON learn_code_drafts TO parikshaa_app;
