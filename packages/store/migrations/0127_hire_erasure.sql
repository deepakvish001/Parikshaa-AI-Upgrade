-- Hire: what erasing and inviting still needed (H2d; docs/HIRE-V2.md §10 S3, S9, P11, B18–B20).

-- How long the notice said an application is kept, when the candidate agreed
-- to it. The company may shorten its period for everyone, never lengthen it
-- for those who were told less (B19). Null: applied before this column.
ALTER TABLE hire_applications ADD COLUMN keep_days integer CHECK (keep_days IS NULL OR keep_days BETWEEN 1 AND 3650);

-- 0074's function blanked what the events say; it left them tied to the
-- candidate's account, which may go on after one application is erased.
CREATE OR REPLACE FUNCTION hire_erase_events(p_org text, p_application text) RETURNS integer
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  blanked integer;
BEGIN
  IF current_setting('parikshaa.actor', true) IS DISTINCT FROM 'staff'
     OR current_setting('parikshaa.org_id', true) IS DISTINCT FROM p_org THEN
    RAISE EXCEPTION 'hire_erase_events: only staff of %', p_org;
  END IF;
  UPDATE public.hire_events SET detail = '{}'::jsonb, candidate_id = NULL
   WHERE org_id = p_org AND application_id = p_application AND (detail <> '{}'::jsonb OR candidate_id IS NOT NULL);
  GET DIAGNOSTICS blanked = ROW_COUNT;
  RETURN blanked;
END $$;

-- What the hourly sweep looks for: decided applications, and invitations nobody took up.
CREATE INDEX hire_applications_decided_idx ON hire_applications (org_id, decided_at) WHERE erased_at IS NULL AND decided_at IS NOT NULL;
CREATE INDEX hire_applications_invited_idx ON hire_applications (org_id, created_at) WHERE status = 'invited';

-- A test sent for an application says so in its invitation (B23): how erasing
-- the application finds every test it had, a retaken one's earlier ones too.
CREATE INDEX invitations_hire_idx ON invitations (org_id, (source ->> 'hire')) WHERE source ? 'hire';
CREATE INDEX hire_round_results_invitation_idx ON hire_round_results (org_id, invitation_id) WHERE invitation_id IS NOT NULL;
