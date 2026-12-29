-- Hire: a candidate writes to the company from their application's page (docs/HIRE-V2.md §10 P14, the other way). The words are
-- sealed in the event, as the company's are.
-- The list is written whole, so it must come after every migration that wrote it before (0150).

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
