WITH RECURSIVE studied AS MATERIALIZED (
  SELECT s.learner_id, s.day, r.report_date,
         ROW_NUMBER() OVER (PARTITION BY s.learner_id ORDER BY s.day) AS n,
         CAST(julianday(s.day) - julianday(LAG(s.day) OVER (PARTITION BY s.learner_id ORDER BY s.day)) AS INTEGER) - 1 AS missed
  FROM sessions s
  JOIN report r ON s.day <= r.report_date
  GROUP BY s.learner_id, s.day, r.report_date
  HAVING SUM(s.minutes) >= 10
),
walk(learner_id, n, day, report_date, streak, freezes) AS (
  SELECT learner_id, n, day, report_date, 1, 0
  FROM studied
  WHERE n = 1
  UNION ALL
  SELECT t.learner_id, t.n, t.day, t.report_date,
         CASE WHEN t.missed <= w.freezes THEN w.streak + 1 ELSE 1 END,
         CASE WHEN t.missed <= w.freezes
              THEN MIN(2, w.freezes - t.missed + ((w.streak + 1) % 7 = 0))
              ELSE w.freezes END
  FROM walk w
  JOIN studied t ON t.learner_id = w.learner_id AND t.n = w.n + 1
),
summary AS (
  SELECT learner_id, MAX(n) AS last_n, MAX(streak) AS longest
  FROM walk
  GROUP BY learner_id
),
today AS (
  SELECT w.learner_id, w.streak, w.freezes, s.longest,
         MAX(0, CAST(julianday(w.report_date) - julianday(w.day) AS INTEGER) - 1) AS tail
  FROM summary s
  JOIN walk w ON w.learner_id = s.learner_id AND w.n = s.last_n
)
SELECT l.learner_id, l.name,
       CASE WHEN t.tail <= t.freezes THEN t.streak ELSE 0 END AS current_streak,
       COALESCE(t.longest, 0) AS longest_streak,
       CASE WHEN t.tail <= t.freezes THEN t.freezes - t.tail ELSE 0 END AS freezes_left
FROM learners l
CROSS JOIN report r
LEFT JOIN today t ON t.learner_id = l.learner_id
ORDER BY current_streak DESC, longest_streak DESC, l.learner_id;
