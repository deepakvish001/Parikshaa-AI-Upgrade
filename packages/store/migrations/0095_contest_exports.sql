-- A contest's large downloads, made in the background (docs/learn/CONTEST.md
-- §5.12; lane C0a; the worker is lane C5b's).
--
-- A job is asked for (POST /contests/:id/exports), taken by a worker, which
-- streams a ZIP, encrypts it chunk by chunk under the export's own data key
-- (wrapped with the key-encryption key, as an attempt's is) and puts it in the
-- bucket, then marks it ready for seven days and at most three downloads. A
-- download link is signed, lives 15 minutes, and every GET checks again who
-- is asking (contest:export_evidence and a second factor, still), that the
-- job is ready, and takes one of its downloads (`downloads < max_downloads`).
-- Erasing an attempt revokes the contest's ready jobs, whose files held its
-- data; copies already downloaded are out of Parikshaa's hands (the README of
-- every ZIP says so).
--
-- Staff only. A worker takes the next job of any organisation through
-- contest_export_next(), as a queue: the oldest queued job, or a running one
-- whose worker has gone quiet, locked so two workers never take the same; it
-- returns the job's organisation, id and claim only, and the worker reads the
-- job in that organisation's staff scope. Each taking counts one more claim;
-- the worker's heartbeat, finish and failure count only with the claim it was
-- given, so a slow worker whose job was taken again learns so at its next
-- heartbeat, stops, and deletes the object it was writing (each claim writes
-- its own object key) rather than racing its replacement.
--
-- New table and function only. The foreign key takes a SHARE ROW EXCLUSIVE
-- lock on exam_contests; no lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

CREATE TABLE contest_export_jobs (
  org_id            text        NOT NULL,
  id                text        NOT NULL,
  contest_id        text        NOT NULL,
  -- everything; code (code, submissions, playback, CSVs); media (photos, in parts); data (CSVs); candidate (one attempt's all).
  kind              text        NOT NULL CHECK (kind IN ('everything', 'code', 'media', 'data', 'candidate')),
  attempt_id        text,
  -- Photos of ID cards only when asked for apart, with a reason.
  include_id_photos boolean     NOT NULL DEFAULT false,
  id_photos_reason  text        CHECK (length(id_photos_reason) <= 300),
  part              integer     NOT NULL DEFAULT 1 CHECK (part >= 1),
  parts             integer     CHECK (parts IS NULL OR parts BETWEEN 1 AND 50),
  state             text        NOT NULL DEFAULT 'queued' CHECK (state IN ('queued', 'running', 'ready', 'failed', 'expired', 'revoked')),
  requested_by      text        NOT NULL,
  requested_at      timestamptz NOT NULL DEFAULT now(),
  started_at        timestamptz,
  heartbeat_at      timestamptz,
  -- How many times a worker took it: the one with the latest claim is its worker.
  claim             integer     NOT NULL DEFAULT 0 CHECK (claim >= 0),
  finished_at       timestamptz,
  progress          integer     NOT NULL DEFAULT 0 CHECK (progress BETWEEN 0 AND 100),
  object_key        text,
  bytes             bigint      CHECK (bytes >= 0),
  sha256            char(64)    CHECK (sha256 IS NULL OR sha256 ~ '^[0-9a-f]{64}$'),
  -- The export's own data key, wrapped with the key-encryption key.
  wrapped_key       text,
  expires_at        timestamptz,
  downloads         integer     NOT NULL DEFAULT 0 CHECK (downloads >= 0),
  max_downloads     integer     NOT NULL DEFAULT 3 CHECK (max_downloads BETWEEN 1 AND 3),
  error             text        CHECK (length(error) <= 500),
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id),
  CHECK ((kind = 'candidate') = (attempt_id IS NOT NULL)),
  CHECK (NOT include_id_photos OR length(id_photos_reason) >= 10),
  CHECK (downloads <= max_downloads),
  CHECK (parts IS NULL OR part <= parts),
  CHECK (state <> 'ready' OR (object_key IS NOT NULL AND bytes IS NOT NULL AND sha256 IS NOT NULL AND wrapped_key IS NOT NULL
                              AND expires_at IS NOT NULL AND finished_at IS NOT NULL)),
  CHECK (state <> 'running' OR started_at IS NOT NULL)
);
CREATE INDEX contest_export_jobs_queue_idx ON contest_export_jobs (state, requested_at) WHERE state IN ('queued', 'running');
CREATE INDEX contest_export_jobs_contest_idx ON contest_export_jobs (org_id, contest_id, requested_at DESC);

ALTER TABLE contest_export_jobs ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON contest_export_jobs AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY contest_export_jobs_staff ON contest_export_jobs
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');

GRANT SELECT, INSERT, UPDATE ON contest_export_jobs TO parikshaa_app;

-- The next job for a worker, of any organisation: the oldest queued one, or a
-- running one whose heartbeat is older than p_stale_before (its worker died).
-- Taken: running, started and beating now, under a new claim. Returns its
-- organisation, id and claim only; nothing else of any job is readable this way.
CREATE FUNCTION contest_export_next(p_now timestamptz, p_stale_before timestamptz)
  RETURNS TABLE (org_id text, id text, claim integer)
  LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF p_stale_before > p_now THEN
    RAISE EXCEPTION 'contest_export_next: a job goes quiet before now, not after';
  END IF;
  RETURN QUERY
    UPDATE public.contest_export_jobs j
       SET state = 'running', started_at = coalesce(j.started_at, p_now), heartbeat_at = p_now, claim = j.claim + 1
     WHERE (j.org_id, j.id) = (
       SELECT q.org_id, q.id FROM public.contest_export_jobs q
        WHERE q.state = 'queued' OR (q.state = 'running' AND q.heartbeat_at < p_stale_before)
        ORDER BY q.requested_at, q.id
        LIMIT 1
        FOR UPDATE SKIP LOCKED)
    RETURNING j.org_id, j.id, j.claim;
END $$;
REVOKE ALL ON FUNCTION contest_export_next(timestamptz, timestamptz) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION contest_export_next(timestamptz, timestamptz) TO parikshaa_app;
