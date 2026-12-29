-- One person in Learn and Jobs (docs/HIRE-V2.md §10 M1; docs/hire/lanes/L5.md; tracker row 192).
--
-- Nothing here says that a learner and a candidate are the same person: that is asked each time, of their addresses, so it
-- cannot outlive an address that changed or an account that went. What is kept is how a session came to be, and what a
-- candidate shares.

-- The person showed the address was theirs as they signed in (Google said so, a mailed link or code): a password alone
-- does not, and does not open Jobs.
ALTER TABLE learner_sessions ADD COLUMN address_proved boolean NOT NULL DEFAULT false;
-- Opened from a session of the other side: the hash of the first of them. It is good only while that one is.
ALTER TABLE learner_sessions ADD COLUMN root_session text;
ALTER TABLE candidate_sessions ADD COLUMN root_session text;

ALTER TABLE learn_sign_ins DROP CONSTRAINT learn_sign_ins_method_check;
ALTER TABLE learn_sign_ins ADD CONSTRAINT learn_sign_ins_method_check CHECK (method IN ('password', 'google', 'signup', 'jobs'));

-- A candidate shows the Learn record of theirs to one company, for one application. The record itself is never copied: a
-- company reads it as it stands, and only while this row is there. The Learn account is named, so that another one made
-- later in the same address is not shown by an old yes.
CREATE TABLE candidate_learn_shares (
  candidate_id   text        NOT NULL REFERENCES candidate_accounts (id),
  org_id         text        NOT NULL REFERENCES organisations (id),
  application_id text        NOT NULL,
  learner_id     text        NOT NULL REFERENCES learners (id),
  shared_at      timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, application_id),
  FOREIGN KEY (org_id, application_id) REFERENCES hire_applications (org_id, id)
);
CREATE INDEX candidate_learn_shares_candidate_idx ON candidate_learn_shares (candidate_id);
CREATE INDEX candidate_learn_shares_learner_idx ON candidate_learn_shares (learner_id);

ALTER TABLE candidate_learn_shares ENABLE ROW LEVEL SECURITY;
-- Like candidate_links (0070) it spans organisations. A candidate has their own; a company's staff read what is shared with
-- them, and take it away with the application (S3), but never add to it.
CREATE POLICY candidate_learn_shares_applicant ON candidate_learn_shares
  USING (current_setting('parikshaa.actor', true) = 'applicant'
         AND candidate_id = current_setting('parikshaa.candidate_id', true))
  WITH CHECK (current_setting('parikshaa.actor', true) = 'applicant'
              AND candidate_id = current_setting('parikshaa.candidate_id', true));
CREATE POLICY candidate_learn_shares_staff_read ON candidate_learn_shares FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'staff'
         AND org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY candidate_learn_shares_staff_drop ON candidate_learn_shares FOR DELETE
  USING (current_setting('parikshaa.actor', true) = 'staff'
         AND org_id = current_setting('parikshaa.org_id', true));
GRANT SELECT, INSERT, UPDATE, DELETE ON candidate_learn_shares TO parikshaa_app;
