-- Hire: offers, joining, and the morning mail to the hiring team (H4c; docs/HIRE-V2.md §10 S13, P13, P17, B30–B33).

ALTER TABLE hire_events DROP CONSTRAINT hire_events_kind_check;
ALTER TABLE hire_events ADD CONSTRAINT hire_events_kind_check
  CHECK (kind IN ('applied', 'invited', 'claimed', 'screened', 'moved', 'rejected',
                  'withdrawn', 'restored', 'test_sent', 'test_blocked', 'test_done', 'ai_interview_sent',
                  'ai_interview_done', 'interview_slots', 'interview_asked', 'interview_scheduled', 'interview_moved',
                  'interview_cancelled', 'interview_no_show', 'interview_done', 'integrity_reviewed',
                  'override', 'note', 'message', 'offer_sent', 'offer_accepted', 'offer_declined',
                  'offer_withdrawn', 'offer_expired', 'hired', 'joining_confirmed', 'joining_question', 'joined',
                  'did_not_join', 'mail_sent'));

-- What the letter says the job is called, and why an offer was turned down.
ALTER TABLE hire_offers ADD COLUMN title text NOT NULL DEFAULT '' CHECK (length(title) <= 200);
ALTER TABLE hire_offers ADD COLUMN decline_reason text
  CHECK (decline_reason IS NULL OR decline_reason IN ('ctc', 'another_offer', 'location', 'joining_date', 'personal', 'other'));
-- What the parts say must not be more than the whole.
ALTER TABLE hire_offers ADD CONSTRAINT hire_offers_parts_check
  CHECK (coalesce(fixed_lpa, 0) + coalesce(variable_lpa, 0) <= ctc_lpa);
CREATE INDEX hire_offers_expiry_idx ON hire_offers (org_id, expires_on) WHERE status = 'sent';
CREATE INDEX hire_offers_joining_idx ON hire_offers (org_id, joining_date) WHERE status = 'accepted';

-- Whether a member of staff wants the morning mail about their jobs.
ALTER TABLE staff_users ADD COLUMN hire_digest boolean NOT NULL DEFAULT true;
