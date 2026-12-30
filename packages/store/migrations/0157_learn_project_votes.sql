-- What learners say of a project they worked on (docs/learn/PROJECTS-PLAN.md, P4; PREP-TRACKER 197): whether it helped, and
-- whether they met one like it in an interview. Only counts are shown to others, and only once enough have said.
CREATE TABLE learn_project_votes (
  org_id     text        NOT NULL,
  project_id text        NOT NULL,
  learner_id text        NOT NULL REFERENCES learners (id),
  -- Null: they have not said.
  helpful    boolean,
  interview  boolean,
  updated_at timestamptz NOT NULL,
  PRIMARY KEY (org_id, project_id, learner_id),
  FOREIGN KEY (org_id, project_id) REFERENCES learn_projects (org_id, id) ON DELETE CASCADE,
  CHECK (helpful IS NOT NULL OR interview IS NOT NULL)
);
CREATE INDEX learn_project_votes_learner_idx ON learn_project_votes (org_id, learner_id);

GRANT SELECT, INSERT, UPDATE, DELETE ON learn_project_votes TO parikshaa_app;
ALTER TABLE learn_project_votes ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON learn_project_votes AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY learn_project_votes_staff ON learn_project_votes
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
CREATE POLICY learn_project_votes_own ON learn_project_votes FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''));

-- The full points of a learner, by when they first got them: the day's streak, the coins and the board read them.
CREATE INDEX learn_project_submissions_full_idx ON learn_project_submissions (org_id, created_at) WHERE points = 100 AND NOT late AND NOT after_reference;
