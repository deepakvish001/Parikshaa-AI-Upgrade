-- Hire: which of a candidate's messages the company has read (docs/hire/lanes/L2.md, section 7): when they last wrote, and
-- the time of the last message someone who may decide on the application has opened. Not who opened it.
ALTER TABLE hire_applications
  ADD COLUMN candidate_wrote_at timestamptz,
  ADD COLUMN messages_read_at   timestamptz;
CREATE INDEX hire_applications_wrote_idx ON hire_applications (org_id, job_id) WHERE candidate_wrote_at IS NOT NULL;
