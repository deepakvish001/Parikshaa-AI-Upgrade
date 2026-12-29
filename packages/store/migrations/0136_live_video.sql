-- Hire: a live interview's video in our own room, and its recording (row 106; docs/HIRE-V2.md §10 M5).
--
-- Nothing of a call passes through this database: only who may join, what the
-- candidate agreed to, and where a sealed recording lies. Without a video
-- provider set up on the server, none of these tables is written.

-- Whether a job's interviews may be recorded, and for how long. No row: they are not.
CREATE TABLE hire_job_video (
  org_id     text        NOT NULL,
  job_id     text        NOT NULL,
  record     boolean     NOT NULL DEFAULT false,
  keep_days  integer     NOT NULL DEFAULT 30 CHECK (keep_days BETWEEN 1 AND 180),
  set_by     text        NOT NULL,
  set_at     timestamptz NOT NULL,
  PRIMARY KEY (org_id, job_id),
  FOREIGN KEY (org_id, job_id) REFERENCES hire_jobs (org_id, id) ON DELETE CASCADE
);

-- What the candidate said to being recorded, after a page that says what is
-- kept, who sees it and for how long. The days are the ones they were told:
-- a company that shortens its period shortens it for them, never the other way.
CREATE TABLE interview_recording_answers (
  org_id         text        NOT NULL,
  interview_id   text        NOT NULL,
  application_id text        NOT NULL,
  answer         text        NOT NULL CHECK (answer IN ('agreed', 'declined', 'withdrawn')),
  notice_hash    text        NOT NULL,
  keep_days      integer     NOT NULL CHECK (keep_days BETWEEN 1 AND 180),
  answered_at    timestamptz NOT NULL,
  PRIMARY KEY (org_id, interview_id)
);

CREATE TABLE interview_recordings (
  org_id         text        NOT NULL,
  id             text        NOT NULL,
  interview_id   text        NOT NULL,
  application_id text        NOT NULL,
  -- going: being made. saving: fetched from the provider and sealed. gone: to be deleted wherever a piece of it is left.
  status         text        NOT NULL CHECK (status IN ('going', 'saving', 'ready', 'failed', 'gone')),
  -- The provider's name for the job that makes it.
  provider_job   text,
  started_by     text        NOT NULL,
  started_at     timestamptz NOT NULL,
  stopped_at     timestamptz,
  -- Until when it is kept, whatever else happens.
  keep_until     timestamptz NOT NULL,
  claimed_at     timestamptz,
  tries          integer     NOT NULL DEFAULT 0,
  -- Its own key, wrapped; without it the pieces read as nothing.
  wrapped_key    text,
  bytes          bigint      NOT NULL DEFAULT 0 CHECK (bytes >= 0),
  pieces         integer     NOT NULL DEFAULT 0 CHECK (pieces >= 0),
  PRIMARY KEY (org_id, id)
);
-- One at a time in a room.
CREATE UNIQUE INDEX interview_recordings_going_idx ON interview_recordings (org_id, interview_id) WHERE status = 'going';
CREATE INDEX interview_recordings_application_idx ON interview_recordings (org_id, application_id);
CREATE INDEX interview_recordings_work_idx ON interview_recordings (org_id) WHERE status IN ('going', 'saving', 'gone');

-- The candidate's phone as a second camera: linked once, by a code that lives five minutes.
CREATE TABLE interview_phones (
  org_id         text        NOT NULL,
  id             text        NOT NULL,
  interview_id   text        NOT NULL,
  application_id text        NOT NULL,
  created_at     timestamptz NOT NULL,
  expires_at     timestamptz NOT NULL,
  device_hash    text,
  -- As a person reads it: "Chrome on Android".
  label          text        CHECK (length(label) <= 80),
  claimed_at     timestamptz,
  revoked_at     timestamptz,
  PRIMARY KEY (org_id, id)
);
CREATE UNIQUE INDEX interview_phones_one_idx ON interview_phones (org_id, interview_id) WHERE revoked_at IS NULL;

-- The call moved to the interview's outside link, on a network the room could
-- not hold. The code and the notes are not part of the call: they stay where they are.
CREATE TABLE interview_calls_outside (
  org_id       text        NOT NULL,
  interview_id text        NOT NULL,
  since        timestamptz NOT NULL,
  -- 'applicant', or the member of staff.
  by           text        NOT NULL,
  PRIMARY KEY (org_id, interview_id)
);

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['hire_job_video', 'interview_recording_answers', 'interview_recordings', 'interview_phones', 'interview_calls_outside'] LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('CREATE POLICY tenant_isolation ON %I AS RESTRICTIVE USING (org_id = current_setting(''parikshaa.org_id'', true)) WITH CHECK (org_id = current_setting(''parikshaa.org_id'', true))', t);
    EXECUTE format('CREATE POLICY %I ON %I USING (current_setting(''parikshaa.actor'', true) = ''staff'') WITH CHECK (current_setting(''parikshaa.actor'', true) = ''staff'')', t || '_staff', t);
    EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON %I TO parikshaa_app', t);
  END LOOP;
END $$;

-- Which organisations have a recording to look after, so the minute's timer asks once and not once each. Ids only.
CREATE FUNCTION interview_recordings_waiting() RETURNS SETOF text
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT DISTINCT org_id FROM public.interview_recordings WHERE status IN ('going', 'saving', 'gone')
$$;
REVOKE ALL ON FUNCTION interview_recordings_waiting() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION interview_recordings_waiting() TO parikshaa_app;
