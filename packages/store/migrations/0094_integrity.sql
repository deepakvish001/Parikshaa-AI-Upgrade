-- Integrity cases, appeals and contest-wide similarity (docs/learn/CONTEST.md
-- §4.1, §5.10, §5.11, §12.1; lane C0a).
--
-- A signal is an observation; a case is what a person decides on. A serious
-- signal opens a case (a rule of core integrity.ts INTEGRITY_RULES, a pair a
-- reviewer sends on from similarity, or a person); a reviewer clears it or
-- confirms it with a reason; a second reviewer countersigns (agrees) or sends
-- it back open (disagrees, both decisions kept in `history`); the learner is
-- told by email and may appeal within `appeal_days` of being told; a third
-- person hears the appeal. Only a case confirmed, countersigned, told and
-- final, of a rated contest, may ever reach a public record (publicEligible).
-- A decided case never changes quietly: new evidence of the same kind opens
-- the next `round`.
--
-- How many different people that takes is the organisation's
-- `integrity_min_reviewers` (owner, 8 Dec 2026, §12.1): 3 by default (decide,
-- countersign and the appeal each by someone else); Parikshaa's own
-- organisation starts at 1, its owner alone, until more reviewers join. So the
-- database does not hold the decider and the countersigner apart: the service
-- does, by the organisation's number (core integrity.ts reviewRefusal), and a
-- case decided and countersigned by one person is shown as a single review.
--
-- A learner reads their own cases only once confirmed and countersigned, and
-- never a cleared one; they file and read their own appeal. Similarity pairs
-- are staff's alone.
--
-- Locks: organisations is locked (ACCESS EXCLUSIVE) while its new column is
-- added and its check scans it; the default is a constant, so the table is
-- not rewritten. The new tables' foreign keys take a SHARE ROW EXCLUSIVE lock
-- on attempts, exams and learners. No lock is waited for over 5 s: then the
-- file rolls back and the deploy is run again.
SET LOCAL lock_timeout = '5s';

-- 1-3: how many different people decide a case, countersign it, and hear its appeal.
ALTER TABLE organisations ADD COLUMN integrity_min_reviewers integer NOT NULL DEFAULT 3
  CONSTRAINT organisations_integrity_min_reviewers_ok CHECK (integrity_min_reviewers BETWEEN 1 AND 3);

CREATE TABLE integrity_cases (
  org_id           text        NOT NULL,
  id               text        NOT NULL,
  -- NULL: not a contest, a plain exam (Hire, later).
  contest_id       text,
  exam_id          text        NOT NULL,
  attempt_id       text        NOT NULL,
  -- NULL once the learner's account is erased: the case stays with the organisation, unnamed.
  learner_id       text        REFERENCES learners (id),
  kind             text        NOT NULL CHECK (kind IN ('tab_switches', 'fullscreen_exits', 'paste_outside', 'devtools',
                     'no_face', 'many_faces', 'face_turned', 'face_check', 'camera', 'screen_share', 'second_screen', 'voice',
                     'sessions', 'third_eye', 'offline', 'typing', 'late_entry', 'identity', 'proxy', 'similarity', 'manual')),
  -- New evidence after a decision opens the next round (§5.10).
  round            integer     NOT NULL DEFAULT 1 CHECK (round >= 1),
  severity         text        NOT NULL CHECK (severity IN ('warn', 'high')),
  origin           text        NOT NULL CHECK (origin IN ('rule', 'similarity', 'person')),
  -- The rule that opened it, as INTEGRITY_RULES names it ('tab_switches>15').
  rule             text        CHECK (length(rule) <= 60),
  summary          text        NOT NULL CHECK (length(summary) BETWEEN 1 AND 300),
  -- [{ type: event | media | pair | submission | note, id, at }]
  evidence         jsonb       NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(evidence) = 'array' AND pg_column_size(evidence) <= 65536),
  -- The contest's ends_at + 180 days: a case still open then is cleared by the system, and its photos go.
  evidence_until   timestamptz NOT NULL,
  -- Decisions a countersigner disagreed with, kept: [{ decidedBy, decidedAt, outcome, reason, disputedBy, disputedAt, disputeReason }].
  history          jsonb       NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(history) = 'array' AND pg_column_size(history) <= 65536),
  state            text        NOT NULL DEFAULT 'open'
                   CHECK (state IN ('open', 'cleared', 'confirmed', 'appealed', 'upheld', 'overturned')),
  opened_at        timestamptz NOT NULL DEFAULT now(),
  -- NULL: a rule opened it.
  opened_by        text,
  decided_at       timestamptz,
  -- A staff user's id, or 'system' for a case cleared when its evidence ran out.
  decided_by       text,
  decision_reason  text        CHECK (length(decision_reason) <= 2000),
  countersigned_at timestamptz,
  countersigned_by text,
  -- notified_at + appeal_days: counted from when the learner was told, not from the countersign.
  appeal_deadline  timestamptz,
  -- When the learner was told: the email went (Mailer), or they opened it themselves first.
  notified_at      timestamptz,
  notify_tries     integer     NOT NULL DEFAULT 0 CHECK (notify_tries >= 0),
  final_at         timestamptz,
  PRIMARY KEY (org_id, id),
  UNIQUE (org_id, attempt_id, kind, round),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id),
  FOREIGN KEY (org_id, exam_id) REFERENCES exams (org_id, id),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id),
  CHECK ((state = 'open') = (decided_at IS NULL)),
  CHECK ((decided_at IS NULL) = (decided_by IS NULL)),
  CHECK ((countersigned_at IS NULL) = (countersigned_by IS NULL)),
  CHECK (countersigned_at IS NULL OR state IN ('confirmed', 'appealed', 'upheld', 'overturned')),
  CHECK (state NOT IN ('appealed', 'upheld', 'overturned') OR countersigned_at IS NOT NULL),
  CHECK (notified_at IS NULL OR countersigned_at IS NOT NULL),
  CHECK ((appeal_deadline IS NULL) = (notified_at IS NULL)),
  CHECK (final_at IS NULL OR state NOT IN ('open', 'appealed')),
  CHECK (final_at IS NULL OR state NOT IN ('confirmed', 'upheld') OR (countersigned_at IS NOT NULL AND notified_at IS NOT NULL))
);
CREATE INDEX integrity_cases_queue_idx ON integrity_cases (org_id, contest_id, state, severity);
CREATE INDEX integrity_cases_attempt_idx ON integrity_cases (org_id, attempt_id, kind, round);
CREATE INDEX integrity_cases_learner_idx ON integrity_cases (learner_id, state) WHERE learner_id IS NOT NULL;
-- What the sweep reads: countersigned, not yet told; told, not yet final.
CREATE INDEX integrity_cases_unnotified_idx ON integrity_cases (countersigned_at) WHERE countersigned_at IS NOT NULL AND notified_at IS NULL;
CREATE INDEX integrity_cases_unfinal_idx ON integrity_cases (appeal_deadline) WHERE notified_at IS NOT NULL AND final_at IS NULL;

CREATE TABLE integrity_appeals (
  org_id     text        NOT NULL,
  id         text        NOT NULL,
  case_id    text        NOT NULL,
  learner_id text        NOT NULL REFERENCES learners (id),
  body       text        NOT NULL CHECK (length(body) BETWEEN 20 AND 4000),
  filed_at   timestamptz NOT NULL DEFAULT now(),
  decided_at timestamptz,
  decided_by text,
  outcome    text        CHECK (outcome IN ('upheld', 'overturned')),
  reason     text        CHECK (length(reason) <= 2000),
  -- Filed after the deadline: the reason is in the body, and a reviewer may still hear it.
  late       boolean     NOT NULL DEFAULT false,
  PRIMARY KEY (org_id, id),
  UNIQUE (org_id, case_id),
  FOREIGN KEY (org_id, case_id) REFERENCES integrity_cases (org_id, id),
  CHECK ((outcome IS NULL) = (decided_at IS NULL)),
  CHECK ((outcome IS NULL) = (decided_by IS NULL)),
  CHECK (decided_at IS NULL OR decided_at >= filed_at)
);
CREATE INDEX integrity_appeals_learner_idx ON integrity_appeals (learner_id);

-- Pairs of a contest's submissions alike enough for a person to look at (§5.11).
CREATE TABLE contest_similarity (
  org_id       text         NOT NULL,
  contest_id   text         NOT NULL,
  letter       text         NOT NULL CHECK (letter ~ '^[A-Z]$'),
  -- a < b, so a pair is found once whichever way it was compared.
  a_submission text         NOT NULL,
  b_submission text         NOT NULL,
  similarity   numeric(4, 3) NOT NULL CHECK (similarity BETWEEN 0 AND 1),
  shared       integer      NOT NULL CHECK (shared >= 0),
  -- probe: one attempt's wrong answer much like another's accepted one, the wrong one first (§5.11).
  kind         text         NOT NULL DEFAULT 'copy' CHECK (kind IN ('copy', 'probe')),
  decision     text         NOT NULL DEFAULT 'pending' CHECK (decision IN ('pending', 'cleared', 'void_a', 'void_b', 'void_both', 'case')),
  decided_by   text,
  decided_at   timestamptz,
  reason       text         CHECK (length(reason) <= 1000),
  found_at     timestamptz  NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, contest_id, a_submission, b_submission),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id),
  FOREIGN KEY (org_id, a_submission) REFERENCES contest_submissions (org_id, id),
  FOREIGN KEY (org_id, b_submission) REFERENCES contest_submissions (org_id, id),
  CHECK (a_submission < b_submission),
  CHECK ((decision = 'pending') = (decided_at IS NULL)),
  CHECK ((decided_at IS NULL) = (decided_by IS NULL))
);
CREATE INDEX contest_similarity_decision_idx ON contest_similarity (org_id, contest_id, decision, letter);

ALTER TABLE integrity_cases    ENABLE ROW LEVEL SECURITY;
ALTER TABLE integrity_appeals  ENABLE ROW LEVEL SECURITY;
ALTER TABLE contest_similarity ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation ON integrity_cases AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY tenant_isolation ON integrity_appeals AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY tenant_isolation ON contest_similarity AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));

CREATE POLICY integrity_cases_staff ON integrity_cases
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
CREATE POLICY integrity_appeals_staff ON integrity_appeals
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
CREATE POLICY contest_similarity_staff ON contest_similarity
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');

-- A learner: their own cases once confirmed and countersigned, never a cleared one.
CREATE POLICY integrity_cases_learner ON integrity_cases FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), '')
         AND countersigned_at IS NOT NULL AND state <> 'cleared');
CREATE POLICY integrity_appeals_learner_read ON integrity_appeals FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''));
-- Of a case they can see (the subquery reads under their own policy), undecided.
CREATE POLICY integrity_appeals_learner_file ON integrity_appeals FOR INSERT
  WITH CHECK (current_setting('parikshaa.actor', true) = 'learner'
              AND learner_id = nullif(current_setting('parikshaa.learner_id', true), '')
              AND outcome IS NULL
              AND EXISTS (SELECT 1 FROM integrity_cases c
                           WHERE c.org_id = integrity_appeals.org_id AND c.id = integrity_appeals.case_id
                             AND c.learner_id = integrity_appeals.learner_id));

GRANT SELECT, INSERT, UPDATE ON integrity_cases, integrity_appeals, contest_similarity TO parikshaa_app;
