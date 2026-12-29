-- Questions drafted by the AI, and how often each bank question was used
-- (docs/HIRE-V2.md §7, §10 F16, F28, P21; H6).
--
-- A draft has a table of its own rather than a status in the bank: whatever
-- reads the bank, today or later, cannot meet a question nobody has approved.
-- Approving one copies it into the bank, with who approved it and when.

-- --- the bank -------------------------------------------------------------------------

ALTER TABLE bank_questions
  ADD COLUMN source      text NOT NULL DEFAULT 'manual' CHECK (source IN ('manual', 'import', 'starter', 'library', 'ai')),
  ADD COLUMN created_by  text,
  ADD COLUMN approved_by text,
  ADD COLUMN approved_at timestamptz,
  -- What the AI wrote is in the bank only with a person's name against it.
  ADD CONSTRAINT bank_questions_ai_approved CHECK (source <> 'ai' OR (approved_by IS NOT NULL AND approved_at IS NOT NULL));

UPDATE bank_questions SET source = 'library' WHERE EXISTS (SELECT 1 FROM unnest(tags) t WHERE t LIKE 'library:%');
UPDATE bank_questions SET source = 'starter' WHERE source = 'manual' AND ('starter' = ANY (tags) OR 'sample' = ANY (tags));

-- Which exams hold a copy of a bank question, and how many people were given
-- it in each: an exam's copy keeps the bank question's id. Counts only; who
-- they were is the attempt's own record.
CREATE TABLE bank_question_uses (
  org_id       text        NOT NULL REFERENCES organisations (id),
  question_id  text        NOT NULL,
  exam_id      text        NOT NULL,
  used_at      timestamptz NOT NULL DEFAULT now(),
  seen         integer     NOT NULL DEFAULT 0 CHECK (seen >= 0),
  last_seen_at timestamptz,
  PRIMARY KEY (org_id, question_id, exam_id),
  FOREIGN KEY (org_id, question_id) REFERENCES bank_questions (org_id, id) ON DELETE CASCADE,
  FOREIGN KEY (org_id, exam_id) REFERENCES exams (org_id, id) ON DELETE CASCADE
);
CREATE INDEX bank_question_uses_exam_idx ON bank_question_uses (org_id, exam_id);

ALTER TABLE bank_question_uses ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON bank_question_uses AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY bank_question_uses_staff ON bank_question_uses
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
GRANT SELECT, INSERT, UPDATE, DELETE ON bank_question_uses TO parikshaa_app;

-- The exams there are already.
INSERT INTO bank_question_uses (org_id, question_id, exam_id, used_at)
SELECT DISTINCT e.org_id, b.id, e.id, e.created_at
  FROM exams e
 CROSS JOIN LATERAL (
   SELECT q ->> 'id' AS id FROM jsonb_array_elements(CASE WHEN jsonb_typeof(e.definition -> 'questions') = 'array' THEN e.definition -> 'questions' ELSE '[]' END) q
   UNION
   SELECT q ->> 'id' FROM jsonb_array_elements(CASE WHEN jsonb_typeof(e.definition -> 'sections') = 'array' THEN e.definition -> 'sections' ELSE '[]' END) s
    CROSS JOIN LATERAL jsonb_array_elements(CASE WHEN jsonb_typeof(s -> 'pool') = 'array' THEN s -> 'pool' ELSE '[]' END) q
 ) held
  JOIN bank_questions b ON b.org_id = e.org_id AND b.id = held.id;

-- And who sat them: an attempt's first entry names the questions on its paper.
UPDATE bank_question_uses u
   SET seen = s.n, last_seen_at = s.last
  FROM (
    SELECT a.org_id, a.exam_id, q.id AS question_id, count(*)::int AS n, max(to_timestamp(l.ts / 1000.0)) AS last
      FROM exam_ledger l
      JOIN attempts a ON a.org_id = l.org_id AND a.id = l.attempt_id
     CROSS JOIN LATERAL jsonb_array_elements_text(CASE WHEN jsonb_typeof(l.event -> 'questionIds') = 'array' THEN l.event -> 'questionIds' ELSE '[]' END) q(id)
     WHERE l.event_type = 'attempt_started'
     GROUP BY a.org_id, a.exam_id, q.id
  ) s
 WHERE u.org_id = s.org_id AND u.exam_id = s.exam_id AND u.question_id = s.question_id;

-- --- asking for drafts --------------------------------------------------------------------

-- One request for a few questions, and what came of it.
CREATE TABLE question_draft_asks (
  org_id      text        NOT NULL REFERENCES organisations (id),
  id          text        NOT NULL,
  -- {topic, skills, about, kind, difficulty, count, marks}: what was asked, as the person asked it.
  asked       jsonb       NOT NULL,
  asked_by    text        NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now(),
  status      text        NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'writing', 'done', 'failed')),
  -- Why it failed, as a code.
  reason      text,
  started_at  timestamptz,
  finished_at timestamptz,
  -- The model's answer until its drafts are saved, so that a retry does not pay for it again.
  reply       jsonb,
  model       text,
  written     integer     NOT NULL DEFAULT 0,
  -- {invalid, alike, reference}: how many were dropped, and for what.
  dropped     jsonb       NOT NULL DEFAULT '{}',
  PRIMARY KEY (org_id, id)
);
CREATE INDEX question_draft_asks_recent_idx ON question_draft_asks (org_id, created_at DESC);

CREATE TABLE question_drafts (
  org_id           text        NOT NULL REFERENCES organisations (id),
  id               text        NOT NULL,
  ask_id           text        NOT NULL,
  -- The question, answer key included; its `id` equals this row's id.
  question         jsonb       NOT NULL,
  topic            text        NOT NULL DEFAULT '',
  difficulty       text        NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  tags             text[]      NOT NULL DEFAULT '{}',
  -- Why the answer is right, for the person who reads it.
  explanation      text        NOT NULL DEFAULT '',
  -- A code question's reference program: {language, source}.
  reference        jsonb,
  status           text        NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'approved', 'discarded')),
  -- Goes up with each edit: an approval names the one its giver read.
  revision         integer     NOT NULL DEFAULT 1,
  created_at       timestamptz NOT NULL DEFAULT now(),
  edited_by        text,
  edited_at        timestamptz,
  decided_by       text,
  decided_at       timestamptz,
  bank_question_id text,
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, ask_id) REFERENCES question_draft_asks (org_id, id),
  FOREIGN KEY (org_id, bank_question_id) REFERENCES bank_questions (org_id, id),
  CHECK ((status = 'waiting') = (decided_by IS NULL)),
  CHECK ((status = 'approved') = (bank_question_id IS NOT NULL))
);
CREATE INDEX question_drafts_waiting_idx ON question_drafts (org_id, created_at) WHERE status = 'waiting';

-- Answer keys: staff only, never a candidate's scope.
ALTER TABLE question_draft_asks ENABLE ROW LEVEL SECURITY;
ALTER TABLE question_drafts ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON question_draft_asks AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY question_draft_asks_staff ON question_draft_asks
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
CREATE POLICY tenant_isolation ON question_drafts AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY question_drafts_staff ON question_drafts
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
GRANT SELECT, INSERT, UPDATE ON question_draft_asks, question_drafts TO parikshaa_app;

-- --- what it costs (F28) --------------------------------------------------------------------

ALTER TABLE model_usage DROP CONSTRAINT model_usage_route_check;
ALTER TABLE model_usage ADD CONSTRAINT model_usage_route_check
  CHECK (route IN ('probe', 'assess', 'grade', 'tutor', 'author', 'interview', 'assist', 'screen', 'drafts'));
