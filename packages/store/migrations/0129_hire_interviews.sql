-- Hire: the interviews a job's rounds hold (H4b; docs/HIRE-V2.md §10 P10, F11, F12, B25–B28, M2).

-- A round of its own: a person sees that who comes is who sat the test (M2).
ALTER TABLE hire_rounds DROP CONSTRAINT hire_rounds_kind_check;
ALTER TABLE hire_rounds ADD CONSTRAINT hire_rounds_kind_check
  CHECK (kind IN ('screen', 'assessment', 'ai_interview', 'interview', 'final_check', 'review', 'offer'));

ALTER TABLE hire_events DROP CONSTRAINT hire_events_kind_check;
ALTER TABLE hire_events ADD CONSTRAINT hire_events_kind_check
  CHECK (kind IN ('applied', 'invited', 'claimed', 'screened', 'moved', 'rejected',
                  'withdrawn', 'restored', 'test_sent', 'test_blocked', 'test_done', 'ai_interview_sent',
                  'ai_interview_done', 'interview_slots', 'interview_asked', 'interview_scheduled', 'interview_moved',
                  'interview_cancelled', 'interview_no_show', 'interview_done', 'integrity_reviewed',
                  'override', 'note', 'message', 'offer_sent', 'offer_accepted', 'offer_declined',
                  'offer_withdrawn', 'offer_expired', 'hired', 'joined', 'did_not_join', 'mail_sent'));

-- An interview the candidate did not come to, and one held at another time:
-- its calendar invite keeps its name and counts up (P10).
ALTER TABLE interviews DROP CONSTRAINT interviews_status_check;
ALTER TABLE interviews ADD CONSTRAINT interviews_status_check CHECK (status IN ('scheduled', 'done', 'cancelled', 'no_show'));
ALTER TABLE interviews ADD COLUMN sequence integer NOT NULL DEFAULT 0 CHECK (sequence >= 0);
-- What the whole panel scores, when the job says it; empty: each member names their own.
ALTER TABLE interviews ADD COLUMN criteria text[] NOT NULL DEFAULT '{}' CHECK (cardinality(criteria) <= 12);
-- Whether each scorecard must say if this is the person who sat the test (M2).
ALTER TABLE interviews ADD COLUMN check_person boolean NOT NULL DEFAULT false;

-- Whose application an interview is for. Its room then opens only for that
-- applicant, signed in, and it goes when the application is erased (S3).
ALTER TABLE interviews ADD COLUMN hire_application text;
ALTER TABLE ai_interviews ADD COLUMN hire_application text;
CREATE INDEX interviews_hire_idx ON interviews (org_id, hire_application) WHERE hire_application IS NOT NULL;
CREATE INDEX ai_interviews_hire_idx ON ai_interviews (org_id, hire_application) WHERE hire_application IS NOT NULL;
CREATE INDEX hire_round_results_interview_idx ON hire_round_results (org_id, interview_id) WHERE interview_id IS NOT NULL;
CREATE INDEX hire_round_results_ai_interview_idx ON hire_round_results (org_id, ai_interview_id) WHERE ai_interview_id IS NOT NULL;
