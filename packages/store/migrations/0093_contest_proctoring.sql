-- What a proctored contest records while it runs (docs/learn/CONTEST.md §4.1,
-- §5.3-§5.6, §6.2; lane C0a).
--
-- proctor_events: the new kinds of §6.2 (the ten of 0011/0059 stay as they
-- were), each with an optional small `detail` and where it came from: the
-- page, the phone, or the server's own observation (a beat that did not come,
-- photos that stopped). `at` stays the server's receive time, as it always
-- was (proctoring.ts); a client's own clock is only ever detail.clientAt. A
-- candidate's scope can no longer write an event that claims to be the
-- server's: those are written in the staff scope.
--
-- proctor_media: screen pictures, the phone's photos and the room scan; what
-- took each (an interval, or an event, and which), its size for an export's
-- estimate, and for a phone's photos the pairing they came from, so a pairing
-- the candidate refused takes its photos with it.
--
-- proctor_event_counts: how many of each kind an attempt sent, and for how
-- long, counted on even after a kind's rows are capped: the integrity rules
-- (core integrity.ts) read these, never the rows, so filling the store with
-- one harmless kind cannot hide another (§5.3). A span still open (a camera
-- off, a face gone, the server not hearing from the page) keeps when it
-- began, so it counts up to when the rules run, the attempt's end included.
--
-- contest_warnings (an invigilator to one candidate), contest_clarifications
-- (a candidate's question and staff's answer), contest_pauses (a whole
-- contest's or one attempt's), contest_submissions (one row per Submit: the
-- board, exports and similarity read these; the code is in the ledger, here
-- its SHA-256), attempt_code_counters (Run and Submit counts that hold across
-- API processes, contest attempts only).
--
-- Locks: proctor_events and proctor_media are locked (ACCESS EXCLUSIVE) while
-- their kind constraints are replaced and checked by one scan each, and
-- proctor_media while its new index is built; the new columns have constant
-- defaults or none, so no table is rewritten. Every new table's foreign keys
-- take a SHARE ROW EXCLUSIVE lock on attempts. No lock is waited for over 5 s:
-- then the file rolls back and the deploy is run again.
SET LOCAL lock_timeout = '5s';

-- --- proctor_events ---------------------------------------------------------------------------------

ALTER TABLE proctor_events DROP CONSTRAINT IF EXISTS proctor_events_kind_check;
ALTER TABLE proctor_events ADD CONSTRAINT proctor_events_kind_check CHECK (kind IN (
  'tab_hidden', 'fullscreen_exit', 'copy', 'paste', 'camera_off', 'camera_on', 'screen_share_off', 'screen_share_on',
  'second_screen', 'voice',
  'tab_visible', 'blur', 'focus', 'fullscreen_return', 'resize',
  'paste_blocked', 'copy_blocked', 'large_paste', 'drop_blocked', 'right_click', 'print_screen', 'key_blocked', 'devtools',
  'devtools_key',
  'no_face', 'many_faces', 'face_turned', 'face_back', 'camera_blocked', 'virtual_camera', 'face_check_unavailable',
  'session_takeover', 'device_changed', 'device_cloned', 'network_changed', 'offline', 'online',
  'third_eye_paired', 'third_eye_lost', 'third_eye_back', 'auto_submit', 'warning_ack',
  'screen_missing', 'frozen_camera', 'late_entry', 'typing_burst', 'code_run', 'judge_budget_spent')) NOT VALID;
ALTER TABLE proctor_events VALIDATE CONSTRAINT proctor_events_kind_check;
-- A flat object of at most 8 keys (the service checks the shape); 1 KB at most.
ALTER TABLE proctor_events ADD COLUMN detail jsonb
  CONSTRAINT proctor_events_detail_ok CHECK (detail IS NULL OR (jsonb_typeof(detail) = 'object' AND pg_column_size(detail) <= 1024));
ALTER TABLE proctor_events ADD COLUMN source text NOT NULL DEFAULT 'page'
  CONSTRAINT proctor_events_source_ok CHECK (source IN ('page', 'phone', 'server'));

-- The page and the phone write in the candidate's scope; the server's own observations only in staff's.
DROP POLICY proctor_events_candidate ON proctor_events;
CREATE POLICY proctor_events_candidate ON proctor_events FOR INSERT
  WITH CHECK (current_setting('parikshaa.actor', true) = 'candidate'
              AND attempt_id = current_setting('parikshaa.attempt_id', true)
              AND source IN ('page', 'phone'));

-- --- proctor_media ----------------------------------------------------------------------------------

ALTER TABLE proctor_media DROP CONSTRAINT IF EXISTS proctor_media_kind_check;
ALTER TABLE proctor_media ADD CONSTRAINT proctor_media_kind_check
  CHECK (kind IN ('selfie', 'id', 'snapshot', 'screen', 'phone', 'room')) NOT VALID;
ALTER TABLE proctor_media VALIDATE CONSTRAINT proctor_media_kind_check;
-- What took it: 'interval', 'event:no_face', 'event:blur'... NULL for the photos of before.
ALTER TABLE proctor_media ADD COLUMN trigger text CONSTRAINT proctor_media_trigger_ok CHECK (trigger IS NULL OR trigger ~ '^[a-z_]+(:[a-z_]+)?$' AND length(trigger) <= 40);
-- The event that took it (proctor_events.id), if one did.
ALTER TABLE proctor_media ADD COLUMN event_id text;
-- The image's size, for an export's estimate before it is made.
ALTER TABLE proctor_media ADD COLUMN bytes integer CONSTRAINT proctor_media_bytes_ok CHECK (bytes IS NULL OR bytes > 0);
-- A phone's photo: the pairing it came from (contest_eye_links.id).
ALTER TABLE proctor_media ADD COLUMN eye_link_id text;
ALTER TABLE proctor_media ADD CONSTRAINT proctor_media_phone_link CHECK (kind NOT IN ('phone', 'room') OR eye_link_id IS NOT NULL) NOT VALID;
ALTER TABLE proctor_media VALIDATE CONSTRAINT proctor_media_phone_link;
-- Each attempt's latest photo of each kind, for the live wall (ProctorStore.latest).
CREATE INDEX proctor_media_latest_idx ON proctor_media (org_id, attempt_id, kind, taken_at DESC);

-- --- counts the rules read ------------------------------------------------------------------------------

-- `kind` is the key core integrity.ts counts under (counterKeyOf, counterUpdatesOf): the page's event
-- kind; the phone's as '<kind>.phone'; the server's own observation of a kind the page sends too as
-- '<kind>.server'; or a count derived from the page's ('fullscreen_exit.counted', 'blur.long').
-- `away_ms`: the time of spans that ended. `open_since`: when the span this key times began, while it
-- lasts (core applyCounterUpdate), on the server's clock.
CREATE TABLE proctor_event_counts (
  org_id     text        NOT NULL,
  attempt_id text        NOT NULL,
  kind       text        NOT NULL CHECK (kind ~ '^[a-z_]+(\.[a-z_]+)?$' AND length(kind) <= 40),
  n          integer     NOT NULL DEFAULT 0 CHECK (n >= 0),
  away_ms    bigint      NOT NULL DEFAULT 0 CHECK (away_ms >= 0),
  open_since timestamptz,
  first_at   timestamptz NOT NULL,
  last_at    timestamptz NOT NULL,
  PRIMARY KEY (org_id, attempt_id, kind),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id),
  CHECK (last_at >= first_at)
);

-- --- invigilation ------------------------------------------------------------------------------------

-- An invigilator's message to one candidate. To everyone: announcements (0008).
CREATE TABLE contest_warnings (
  org_id     text        NOT NULL,
  id         text        NOT NULL,
  contest_id text        NOT NULL,
  attempt_id text        NOT NULL,
  -- Which of the console's ready messages, if one; NULL: their own words.
  preset     text        CHECK (preset IS NULL OR length(preset) <= 40),
  message    text        NOT NULL CHECK (length(message) BETWEEN 1 AND 500),
  sent_by    text        NOT NULL,
  sent_at    timestamptz NOT NULL DEFAULT now(),
  acked_at   timestamptz,
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id),
  CHECK (acked_at IS NULL OR acked_at >= sent_at)
);
CREATE INDEX contest_warnings_attempt_idx ON contest_warnings (org_id, attempt_id, sent_at);

-- A candidate's question to staff (a clarification). The answer goes to that
-- attempt alone, or to everyone (then an announcement is made of it too).
CREATE TABLE contest_clarifications (
  org_id      text        NOT NULL,
  id          text        NOT NULL,
  contest_id  text        NOT NULL,
  attempt_id  text        NOT NULL,
  -- The problem it is about; NULL: the contest in general.
  letter      text        CHECK (letter IS NULL OR letter ~ '^[A-Z]$'),
  question    text        NOT NULL CHECK (length(question) BETWEEN 1 AND 500),
  asked_at    timestamptz NOT NULL DEFAULT now(),
  answer      text        CHECK (length(answer) BETWEEN 1 AND 1000),
  answered_by text,
  answered_at timestamptz,
  to_all      boolean     NOT NULL DEFAULT false,
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id),
  CHECK ((answer IS NULL) = (answered_at IS NULL)),
  CHECK ((answer IS NULL) = (answered_by IS NULL)),
  CHECK (answer IS NOT NULL OR NOT to_all)
);
CREATE INDEX contest_clarifications_queue_idx ON contest_clarifications (org_id, contest_id, answered_at NULLS FIRST, asked_at);
CREATE INDEX contest_clarifications_attempt_idx ON contest_clarifications (org_id, attempt_id, asked_at);

-- A pause: attempt_id NULL is the whole contest. When it ends, its minutes are
-- given back to the attempt(s) it held (§5.6).
CREATE TABLE contest_pauses (
  org_id     text        NOT NULL,
  id         text        NOT NULL,
  contest_id text        NOT NULL,
  attempt_id text,
  started_at timestamptz NOT NULL,
  ended_at   timestamptz,
  reason     text        NOT NULL CHECK (length(reason) BETWEEN 3 AND 500),
  started_by text        NOT NULL,
  ended_by   text,
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id),
  CHECK (ended_at IS NULL OR ended_at >= started_at),
  CHECK ((ended_at IS NULL) = (ended_by IS NULL))
);
CREATE INDEX contest_pauses_contest_idx ON contest_pauses (org_id, contest_id, started_at);
-- At most one open pause of the whole contest, and of each attempt.
CREATE UNIQUE INDEX contest_pauses_open ON contest_pauses (org_id, contest_id, coalesce(attempt_id, '')) WHERE ended_at IS NULL;

-- --- the judge ---------------------------------------------------------------------------------------

-- One row per Submit. The code is in the ledger (answer_submitted); here its
-- SHA-256, and what the judge said, test by test, for the board and for staff.
CREATE TABLE contest_submissions (
  org_id        text        NOT NULL,
  id            text        NOT NULL,
  contest_id    text        NOT NULL,
  attempt_id    text        NOT NULL,
  letter        text        NOT NULL CHECK (letter ~ '^[A-Z]$'),
  question_id   text        NOT NULL,
  seq           bigint      GENERATED ALWAYS AS IDENTITY,
  -- The ledger's submittedAt: what counts, even when it waited in the judge's queue.
  at            timestamptz NOT NULL,
  language      text        NOT NULL CHECK (length(language) BETWEEN 1 AND 20),
  code_sha256   char(64)    NOT NULL CHECK (code_sha256 ~ '^[0-9a-f]{64}$'),
  verdict       text        NOT NULL CHECK (verdict IN ('pending', 'accepted', 'partial', 'wrong_answer', 'time_limit',
                                                        'memory_limit', 'runtime_error', 'compile_error', 'judge_error')),
  passed        integer     CHECK (passed >= 0),
  total         integer     CHECK (total >= 0),
  -- IOI points; NULL in ICPC.
  score         numeric(10, 2) CHECK (score >= 0),
  -- One letter per test run, in order (core contest.ts verdictChar): A W T M R E.
  verdicts      text        CHECK (verdicts ~ '^[AWTMRE]*$' AND length(verdicts) <= 4000),
  times_ms      integer[]   CHECK (cardinality(times_ms) <= 4000),
  max_time_ms   integer     CHECK (max_time_ms >= 0),
  max_memory_kb integer     CHECK (max_memory_kb >= 0),
  -- 1-based: the first test that failed.
  first_failed  integer     CHECK (first_failed >= 1),
  -- The judge stopped at a failure (§5.5): the tests after it were never run.
  stopped_early boolean     NOT NULL DEFAULT false,
  -- The runner's time for it: an attempt's judge budget is their sum.
  runner_ms     integer     CHECK (runner_ms >= 0),
  -- Made after the contest's ends_at (an extension): looked at first for similarity.
  after_end     boolean     NOT NULL DEFAULT false,
  judged_at     timestamptz,
  voided_at     timestamptz,
  voided_by     text,
  void_reason   text        CHECK (length(void_reason) <= 500),
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id),
  CHECK (passed IS NULL OR total IS NULL OR passed <= total),
  CHECK ((verdict = 'pending') = (judged_at IS NULL)),
  CHECK ((voided_at IS NULL) = (voided_by IS NULL))
);
CREATE INDEX contest_submissions_board_idx   ON contest_submissions (org_id, contest_id, attempt_id, letter, seq);
CREATE INDEX contest_submissions_feed_idx    ON contest_submissions (org_id, contest_id, seq DESC);
CREATE INDEX contest_submissions_pending_idx ON contest_submissions (org_id, at) WHERE verdict = 'pending';
-- One submission of an attempt in the judge at a time (§5.5): a second Submit is refused (409 judging).
CREATE UNIQUE INDEX contest_submissions_one_pending ON contest_submissions (org_id, attempt_id) WHERE verdict = 'pending';

-- Run and Submit counts, in place of ExamService's per-process maps, for
-- contest attempts only; hiring exams keep the maps (their behaviour does not change).
CREATE TABLE attempt_code_counters (
  org_id      text    NOT NULL,
  attempt_id  text    NOT NULL,
  question_id text    NOT NULL,
  runs        integer NOT NULL DEFAULT 0 CHECK (runs >= 0),
  submits     integer NOT NULL DEFAULT 0 CHECK (submits >= 0),
  PRIMARY KEY (org_id, attempt_id, question_id),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id)
);

-- --- row-level security ----------------------------------------------------------------------------------

ALTER TABLE proctor_event_counts   ENABLE ROW LEVEL SECURITY;
ALTER TABLE contest_warnings       ENABLE ROW LEVEL SECURITY;
ALTER TABLE contest_clarifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE contest_pauses         ENABLE ROW LEVEL SECURITY;
ALTER TABLE contest_submissions    ENABLE ROW LEVEL SECURITY;
ALTER TABLE attempt_code_counters  ENABLE ROW LEVEL SECURITY;

DO $$
DECLARE
  t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['proctor_event_counts', 'contest_warnings', 'contest_clarifications', 'contest_pauses',
                           'contest_submissions', 'attempt_code_counters'] LOOP
    EXECUTE format($p$CREATE POLICY tenant_isolation ON %I AS RESTRICTIVE
      USING (org_id = current_setting('parikshaa.org_id', true))
      WITH CHECK (org_id = current_setting('parikshaa.org_id', true))$p$, t);
    EXECUTE format($p$CREATE POLICY %I ON %I
      USING (current_setting('parikshaa.actor', true) = 'staff')
      WITH CHECK (current_setting('parikshaa.actor', true) = 'staff')$p$, t || '_staff', t);
  END LOOP;
END $$;

-- A candidate reads the warnings sent to their attempt, and says they read them.
CREATE POLICY contest_warnings_candidate_read ON contest_warnings FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'candidate'
         AND attempt_id = current_setting('parikshaa.attempt_id', true));
CREATE POLICY contest_warnings_candidate_ack ON contest_warnings FOR UPDATE
  USING (current_setting('parikshaa.actor', true) = 'candidate'
         AND attempt_id = current_setting('parikshaa.attempt_id', true))
  WITH CHECK (current_setting('parikshaa.actor', true) = 'candidate'
              AND attempt_id = current_setting('parikshaa.attempt_id', true));
-- A candidate asks, and reads their own questions; answers are staff's to write.
CREATE POLICY contest_clarifications_candidate_read ON contest_clarifications FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'candidate'
         AND attempt_id = current_setting('parikshaa.attempt_id', true));
CREATE POLICY contest_clarifications_candidate_ask ON contest_clarifications FOR INSERT
  WITH CHECK (current_setting('parikshaa.actor', true) = 'candidate'
              AND attempt_id = current_setting('parikshaa.attempt_id', true)
              AND answer IS NULL AND NOT to_all);
-- A candidate reads their own submissions; the service writes them in the staff scope.
CREATE POLICY contest_submissions_candidate_read ON contest_submissions FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'candidate'
         AND attempt_id = current_setting('parikshaa.attempt_id', true));
CREATE POLICY attempt_code_counters_candidate ON attempt_code_counters
  USING (current_setting('parikshaa.actor', true) = 'candidate'
         AND attempt_id = current_setting('parikshaa.attempt_id', true))
  WITH CHECK (current_setting('parikshaa.actor', true) = 'candidate'
              AND attempt_id = current_setting('parikshaa.attempt_id', true));

GRANT SELECT, INSERT, UPDATE, DELETE ON proctor_event_counts TO parikshaa_app;
GRANT SELECT, INSERT, DELETE ON contest_warnings TO parikshaa_app;
GRANT UPDATE (acked_at) ON contest_warnings TO parikshaa_app;
GRANT SELECT, INSERT, DELETE ON contest_clarifications TO parikshaa_app;
GRANT UPDATE (answer, answered_by, answered_at, to_all) ON contest_clarifications TO parikshaa_app;
GRANT SELECT, INSERT ON contest_pauses TO parikshaa_app;
GRANT UPDATE (ended_at, ended_by) ON contest_pauses TO parikshaa_app;
GRANT SELECT, INSERT, UPDATE ON contest_submissions, attempt_code_counters TO parikshaa_app;
