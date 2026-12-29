-- Hire: a question to an applicant about something the company looked at (docs/hire/lanes/L2.md, section 6).
--
-- They have a day to answer in words, at /my. The question and the answer are sealed under the "hire" record key, bound
-- to the application and to the question, and go when the application is erased. `code` is the sign it was asked about:
-- the company's alone, so an applicant's own scope reads nothing here, and the service leaves it out of what it sends them.
CREATE TABLE hire_questions (
  org_id         text        NOT NULL,
  id             text        NOT NULL,
  application_id text        NOT NULL,
  code           text        CHECK (code IS NULL OR length(code) <= 60),
  question       text        NOT NULL,
  asked_by       text        NOT NULL,
  asked_at       timestamptz NOT NULL,
  answer_by      timestamptz NOT NULL CHECK (answer_by > asked_at),
  answer         text,
  answered_at    timestamptz,
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, application_id) REFERENCES hire_applications (org_id, id),
  CHECK ((answer IS NULL) = (answered_at IS NULL))
);
CREATE INDEX hire_questions_application_idx ON hire_questions (org_id, application_id, asked_at);

ALTER TABLE hire_questions ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON hire_questions AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY hire_questions_staff ON hire_questions
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
GRANT SELECT, INSERT, UPDATE, DELETE ON hire_questions TO parikshaa_app;

-- That one was asked and answered is in the company's timeline, without the words.
ALTER TABLE hire_events DROP CONSTRAINT hire_events_kind_check;
ALTER TABLE hire_events ADD CONSTRAINT hire_events_kind_check
  CHECK (kind IN ('applied', 'invited', 'claimed', 'screened', 'moved', 'rejected',
                  'withdrawn', 'restored', 'test_sent', 'test_blocked', 'test_done', 'ai_interview_sent',
                  'ai_interview_done', 'interview_slots', 'interview_asked', 'interview_scheduled', 'interview_moved',
                  'interview_cancelled', 'interview_no_show', 'interview_done', 'integrity_reviewed',
                  'question_asked', 'question_answered',
                  'override', 'note', 'message', 'candidate_message', 'offer_sent', 'offer_accepted', 'offer_declined',
                  'offer_withdrawn', 'offer_expired', 'hired', 'joining_confirmed', 'joining_question', 'joined',
                  'did_not_join', 'mail_sent'));
ALTER TABLE hire_events DROP CONSTRAINT hire_events_private_kinds;
ALTER TABLE hire_events ADD CONSTRAINT hire_events_private_kinds
  CHECK (NOT candidate_visible OR kind NOT IN ('note', 'override', 'integrity_reviewed', 'screened', 'question_asked', 'question_answered'));
