-- Coins, the rest (tracker row 147, lane C).
--
-- 1. learn_answers_shown: which choice and number questions a learner was already told the answer of (a lesson's quiz, a
--    sprint's quiz, a set handed in). A right answer to one of them afterwards is marked right and pays no coins. One
--    row a question, read by its key, so a submission never opens a paper to know.
-- 2. prep_store_orders.request_key: the browser's own name for one purchase, so one sent twice buys once.
--
-- Safe while the previous API serves: a new table, a nullable column without a default, two indexes over small tables.
-- Locks: learners, practice_problems and prep_store_orders are held for the length of quick catalogue changes. The rows
-- copied in are read from finished papers and sprint quizzes, without a lock on them.

CREATE TABLE learn_answers_shown (
  org_id     text        NOT NULL,
  learner_id text        NOT NULL REFERENCES learners (id),
  problem_id text        NOT NULL,
  shown_at   timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, learner_id, problem_id),
  FOREIGN KEY (org_id, problem_id) REFERENCES practice_problems (org_id, id)
);

-- What was shown before this table: papers handed in and sprint quizzes taken. A lesson's quiz left no record until now.
INSERT INTO learn_answers_shown (org_id, learner_id, problem_id, shown_at)
SELECT s.org_id, s.learner_id, s.problem_id, min(s.at)
  FROM (
    SELECT a.org_id, a.learner_id, q ->> 'problemId' AS problem_id, a.submitted_at AS at
      FROM learn_set_attempts a CROSS JOIN LATERAL jsonb_array_elements(a.paper) q WHERE a.submitted_at IS NOT NULL
    UNION ALL
    SELECT z.org_id, z.learner_id, k, z.taken_at
      FROM prep_sprint_quizzes z CROSS JOIN LATERAL jsonb_object_keys(CASE WHEN jsonb_typeof(z.results) = 'object' THEN z.results ELSE '{}' END) k
  ) s
  JOIN practice_problems p ON p.org_id = s.org_id AND p.id = s.problem_id
 GROUP BY s.org_id, s.learner_id, s.problem_id
ON CONFLICT DO NOTHING;

ALTER TABLE learn_answers_shown ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON learn_answers_shown AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY learn_answers_shown_staff ON learn_answers_shown
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
-- A learner's own hand-in writes it, in its own transaction; nothing in a learner's scope takes a row away.
CREATE POLICY learn_answers_shown_own ON learn_answers_shown FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'learner' AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''));
CREATE POLICY learn_answers_shown_add ON learn_answers_shown FOR INSERT
  WITH CHECK (current_setting('parikshaa.actor', true) = 'learner' AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''));
GRANT SELECT, INSERT, DELETE ON learn_answers_shown TO parikshaa_app;

-- A proctored contest's published result shows its questions' answers too: found from the practice question.
CREATE INDEX learn_contest_mcq_sources_problem ON learn_contest_mcq_sources (org_id, problem_id);

ALTER TABLE prep_store_orders ADD COLUMN request_key text CHECK (length(request_key) BETWEEN 8 AND 64);
CREATE UNIQUE INDEX prep_store_orders_request_idx ON prep_store_orders (org_id, learner_id, request_key) WHERE request_key IS NOT NULL;
