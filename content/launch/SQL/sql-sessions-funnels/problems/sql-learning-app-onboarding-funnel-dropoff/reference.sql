WITH
timed AS (
  SELECT event_id, learner_id, step,
         CAST(strftime('%s', happened_at) AS INTEGER) AS ts
  FROM onboarding_events
),
marked AS (
  SELECT *,
         ROW_NUMBER() OVER (PARTITION BY learner_id ORDER BY ts, event_id) AS rn,
         CASE WHEN ts - LAG(ts) OVER (PARTITION BY learner_id ORDER BY ts, event_id) <= 1800
              THEN 0 ELSE 1 END AS starts
  FROM timed
),
ev AS (
  SELECT *, SUM(starts) OVER (PARTITION BY learner_id ORDER BY rn) AS sess
  FROM marked
),
s1 AS (
  SELECT learner_id, sess, MIN(rn) AS rn FROM ev WHERE step = 'signup' GROUP BY learner_id, sess
),
s2 AS (
  SELECT e.learner_id, e.sess, MIN(e.rn) AS rn
  FROM ev e JOIN s1 ON s1.learner_id = e.learner_id AND s1.sess = e.sess AND e.rn > s1.rn
  WHERE e.step = 'pick_goal'
  GROUP BY e.learner_id, e.sess
),
s3 AS (
  SELECT e.learner_id, e.sess, MIN(e.rn) AS rn
  FROM ev e JOIN s2 ON s2.learner_id = e.learner_id AND s2.sess = e.sess AND e.rn > s2.rn
  WHERE e.step = 'first_lesson'
  GROUP BY e.learner_id, e.sess
),
s4 AS (
  SELECT e.learner_id, e.sess, MIN(e.rn) AS rn
  FROM ev e JOIN s3 ON s3.learner_id = e.learner_id AND s3.sess = e.sess AND e.rn > s3.rn
  WHERE e.step = 'first_quiz'
  GROUP BY e.learner_id, e.sess
),
hits AS (
  SELECT learner_id, 1 AS step_no FROM s1
  UNION ALL SELECT learner_id, 2 FROM s2
  UNION ALL SELECT learner_id, 3 FROM s3
  UNION ALL SELECT learner_id, 4 FROM s4
),
deepest AS (
  SELECT learner_id, MAX(step_no) AS depth FROM hits GROUP BY learner_id
),
steps(step_no, step) AS (
  VALUES (1, 'signup'), (2, 'pick_goal'), (3, 'first_lesson'), (4, 'first_quiz')
),
counted AS (
  SELECT s.step_no, s.step,
         COUNT(d.learner_id) AS reached,
         COUNT(CASE WHEN d.depth = s.step_no THEN 1 END) AS stopped
  FROM steps s
  LEFT JOIN deepest d ON d.depth >= s.step_no
  GROUP BY s.step_no, s.step
)
SELECT step_no, step, reached,
       CASE WHEN step_no < 4 THEN stopped END AS dropped,
       CASE WHEN step_no < 4 AND reached > 0 THEN ROUND(100.0 * stopped / reached, 1) END AS drop_pct
FROM counted
ORDER BY step_no;
