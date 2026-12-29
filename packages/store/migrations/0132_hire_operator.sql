-- Hire: what Parikshaa itself sees and does (H7; docs/HIRE-V2.md §8, §10 F1, S11, S18, B40–B42).

-- A job Parikshaa took down: closed, and gone from its public page. The company is told why.
ALTER TABLE hire_jobs ADD COLUMN taken_down_at timestamptz;
ALTER TABLE hire_jobs ADD COLUMN taken_down_reason text CHECK (length(taken_down_reason) <= 500);
CREATE INDEX hire_jobs_held_idx ON hire_jobs (org_id) WHERE status = 'held';

-- "Report this job", from its public page. Read by Parikshaa's operators
-- alone: a company learns what was decided, never that someone wrote, or who.
CREATE TABLE hire_job_reports (
  id          text        PRIMARY KEY,
  org_id      text        NOT NULL,
  job_id      text        NOT NULL,
  reason      text        NOT NULL CHECK (reason IN ('asks_for_money', 'not_real', 'not_as_said', 'offensive', 'other')),
  -- Sealed under the "hire" record key, bound to the report.
  note        text        CHECK (length(note) <= 8000),
  -- A blind index of the account or the network it came from: one person counts once. Not who.
  reporter    text        NOT NULL,
  created_at  timestamptz NOT NULL,
  outcome     text        CHECK (outcome IS NULL OR outcome IN ('kept', 'taken_down')),
  resolved_by text,
  resolved_at timestamptz,
  FOREIGN KEY (org_id, job_id) REFERENCES hire_jobs (org_id, id) ON DELETE CASCADE
);
CREATE UNIQUE INDEX hire_job_reports_once_idx ON hire_job_reports (org_id, job_id, reporter) WHERE outcome IS NULL;
CREATE INDEX hire_job_reports_open_idx ON hire_job_reports (created_at) WHERE outcome IS NULL;

ALTER TABLE hire_job_reports ENABLE ROW LEVEL SECURITY;
CREATE POLICY hire_job_reports_operator ON hire_job_reports
  USING (current_setting('parikshaa.actor', true) = 'operator')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'operator');
GRANT SELECT, UPDATE, DELETE ON hire_job_reports TO parikshaa_app;

-- Filed by anyone who can read the job's page, into a table they cannot read.
-- False: they have one waiting already, or there is no such published job.
CREATE FUNCTION hire_file_job_report(p_id text, p_org text, p_job text, p_reason text, p_note text, p_reporter text, p_at timestamptz) RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.hire_jobs WHERE org_id = p_org AND id = p_job AND public_code IS NOT NULL AND taken_down_at IS NULL) THEN
    RETURN false;
  END IF;
  INSERT INTO public.hire_job_reports (id, org_id, job_id, reason, note, reporter, created_at)
  VALUES (p_id, p_org, p_job, p_reason, p_note, p_reporter, p_at) ON CONFLICT DO NOTHING;
  RETURN FOUND;
END $$;
REVOKE ALL ON FUNCTION hire_file_job_report(text, text, text, text, text, text, timestamptz) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION hire_file_job_report(text, text, text, text, text, text, timestamptz) TO parikshaa_app;
