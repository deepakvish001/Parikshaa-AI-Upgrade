-- Proctored coding contests (docs/learn/CONTEST.md §4.1; lane C0a; tracker
-- plan row 143a): a contest is an exam in contest mode (ExamPolicy.mode =
-- "contest"), and this is what the exam does not hold. One row per contest,
-- one exam per contest (UNIQUE exam_id), and the problems' letters, points
-- and IOI groups. The questions themselves, hidden tests included, are in the
-- exam's definition, copied in under fresh random ids (q_<22>), never a
-- practice problem's slug (§5.7).
--
-- When a contest starts is `starts_at` here, and nowhere else: the exam is
-- frozen once its lobby opens, and a contest may still be postponed after
-- that (§4.2, §5.7). The exam's window only says when the lobby opens and
-- when everything closes.
--
-- Staff manage both tables. A learner (Practice's actor) reads a contest once
-- it is scheduled, to list it and show its brief; never a draft or a
-- cancelled one. Staff and learners share one database role, so a column
-- grant cannot hide `eligibility` (the allowed emails) from a learner's scope:
-- ContestStore's learner queries name their columns and never that one, and
-- the brief serves only `{ kind, eligible }` (§4.1). Nobody but staff reads
-- the problems' rows: the service hands letters and points out from the staff
-- scope, and only once the contest has started.
--
-- New tables only. The foreign keys take a SHARE ROW EXCLUSIVE lock on
-- organisations and exams until the file commits (one transaction,
-- migrate.ts); no lock is waited for over 5 s: then the file rolls back and
-- the deploy is run again (0079).
SET LOCAL lock_timeout = '5s';

CREATE TABLE exam_contests (
  org_id                  text        NOT NULL REFERENCES organisations (id),
  id                      text        NOT NULL,
  exam_id                 text        NOT NULL,
  slug                    text        NOT NULL CHECK (slug ~ '^[a-z0-9][a-z0-9-]{0,78}[a-z0-9]$'),
  title                   text        NOT NULL CHECK (length(title) BETWEEN 1 AND 160),
  description             text        NOT NULL DEFAULT '' CHECK (length(description) <= 20000),
  state                   text        NOT NULL DEFAULT 'draft'
                          CHECK (state IN ('draft', 'scheduled', 'live', 'ended', 'reviewing', 'published', 'cancelled')),
  -- Unlisted: reached by its link only, never in the list.
  visibility              text        NOT NULL DEFAULT 'listed' CHECK (visibility IN ('listed', 'unlisted')),
  -- False: published or practice-contest problems are allowed (they can be
  -- solved on Learn without a penalty first); its board says "Unrated", and
  -- nothing of it reaches anyone's public integrity record.
  rated                   boolean     NOT NULL DEFAULT true,
  registration_opens_at   timestamptz,
  registration_closes_at  timestamptz,
  lobby_minutes           integer     NOT NULL DEFAULT 30 CHECK (lobby_minutes BETWEEN 10 AND 120),
  starts_at               timestamptz NOT NULL,
  ends_at                 timestamptz NOT NULL,
  late_entry_minutes      integer     NOT NULL DEFAULT 15 CHECK (late_entry_minutes BETWEEN 0 AND 60),
  scoring                 text        NOT NULL DEFAULT 'icpc' CHECK (scoring IN ('icpc', 'ioi')),
  penalty_minutes         integer     NOT NULL DEFAULT 20 CHECK (penalty_minutes BETWEEN 0 AND 120),
  wrong_penalty_points    integer     NOT NULL DEFAULT 0 CHECK (wrong_penalty_points BETWEEN 0 AND 1000),
  freeze_minutes          integer     NOT NULL DEFAULT 0 CHECK (freeze_minutes >= 0),
  results                 text        NOT NULL DEFAULT 'after_review' CHECK (results IN ('live', 'after_end', 'after_review')),
  feedback                text        NOT NULL DEFAULT 'first_failure'
                          CHECK (feedback IN ('first_failure', 'all_verdicts', 'samples_only')),
  max_submits_per_problem integer     NOT NULL DEFAULT 50 CHECK (max_submits_per_problem BETWEEN 1 AND 200),
  languages               text[]      NOT NULL DEFAULT '{cpp,java,python}' CHECK (cardinality(languages) BETWEEN 1 AND 8),
  -- Which preset the proctoring started from; 'custom' once any toggle differs
  -- (core contest.ts presetOf). The policy itself is the exam's.
  preset                  text        NOT NULL CHECK (preset IN ('standard', 'strict', 'maximum', 'custom')),
  -- core contest.ts EligibilityRule: open, email domains, an email list, a class.
  eligibility             jsonb       NOT NULL DEFAULT '{"kind":"open"}'
                          CHECK (jsonb_typeof(eligibility) = 'object' AND pg_column_size(eligibility) <= 262144),
  capacity                integer     CHECK (capacity IS NULL OR capacity BETWEEN 1 AND 100000),
  -- Owner, 8 Dec 2026 (§12.2): anyone may take a contest; a learner under 18
  -- needs a guardian's consent in the lobby (0092). True only when an admin
  -- keeps a contest to adults.
  adults_only             boolean     NOT NULL DEFAULT false,
  appeal_days             integer     NOT NULL DEFAULT 7 CHECK (appeal_days BETWEEN 3 AND 30),
  media_keep_days         integer     NOT NULL DEFAULT 90 CHECK (media_keep_days BETWEEN 30 AND 365),
  -- Before results are published, the identity of this many of the top ranks
  -- (and of anyone with a high case) must have been reviewed by a person.
  identity_review_top     integer     NOT NULL DEFAULT 100 CHECK (identity_review_top BETWEEN 0 AND 100000),
  -- The whole contest is paused right now (contest_pauses, 0093, holds each pause).
  paused_at               timestamptz,
  created_by              text        NOT NULL,
  created_at              timestamptz NOT NULL DEFAULT now(),
  updated_at              timestamptz NOT NULL DEFAULT now(),
  scheduled_by            text,
  scheduled_at            timestamptz,
  ended_by                text,
  ended_at                timestamptz,
  end_reason              text        CHECK (length(end_reason) <= 500),
  results_published_by    text,
  results_published_at    timestamptz,
  PRIMARY KEY (org_id, id),
  UNIQUE (org_id, slug),
  UNIQUE (org_id, exam_id),
  FOREIGN KEY (org_id, exam_id) REFERENCES exams (org_id, id),
  CHECK (ends_at > starts_at AND ends_at - starts_at <= interval '12 hours'),
  CHECK (registration_opens_at IS NULL OR registration_closes_at IS NULL OR registration_opens_at < registration_closes_at),
  CHECK (registration_closes_at IS NULL OR registration_closes_at <= ends_at),
  CHECK (freeze_minutes * interval '1 minute' < ends_at - starts_at)
);
CREATE INDEX exam_contests_when_idx ON exam_contests (org_id, state, starts_at);

CREATE TABLE exam_contest_problems (
  org_id            text        NOT NULL,
  contest_id        text        NOT NULL,
  letter            text        NOT NULL CHECK (letter ~ '^[A-Z]$'),
  -- The question's id in the exam (exam.questions[].id): fresh and random, never a slug.
  question_id       text        NOT NULL CHECK (question_id ~ '^q_[A-Za-z0-9_-]{22}$'),
  -- practice_problems.id it was copied from; NULL: written here.
  source_problem_id text,
  -- The source problem's updated_at when it was copied.
  source_stamp      text,
  points            integer     NOT NULL DEFAULT 100 CHECK (points BETWEEN 1 AND 10000),
  -- IOI groups (core contest.ts ContestGroup): label, points, a 1-based range of tests.
  groups            jsonb       NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(groups) = 'array' AND pg_column_size(groups) <= 8192),
  -- When a reference solution last passed every test in the judge.
  checked_at        timestamptz,
  -- The Hinglish overlay (statement, formats, constraints, sample explanations); never tests.
  text_hi_latn      jsonb       CHECK (text_hi_latn IS NULL OR (jsonb_typeof(text_hi_latn) = 'object' AND pg_column_size(text_hi_latn) <= 65536)),
  position          integer     NOT NULL CHECK (position >= 0),
  PRIMARY KEY (org_id, contest_id, letter),
  UNIQUE (org_id, contest_id, question_id),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id) ON DELETE CASCADE
);

ALTER TABLE exam_contests         ENABLE ROW LEVEL SECURITY;
ALTER TABLE exam_contest_problems ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation ON exam_contests AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY tenant_isolation ON exam_contest_problems AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));

CREATE POLICY exam_contests_staff ON exam_contests
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
CREATE POLICY exam_contest_problems_staff ON exam_contest_problems
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');

-- A learner, or a visitor not signed in, reads a contest once it is scheduled.
CREATE POLICY exam_contests_learner ON exam_contests FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'learner' AND state NOT IN ('draft', 'cancelled'));

GRANT SELECT, INSERT, UPDATE ON exam_contests TO parikshaa_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON exam_contest_problems TO parikshaa_app;
