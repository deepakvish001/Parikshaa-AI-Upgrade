WITH RECURSIVE studied AS MATERIALIZED (
  SELECT learner_id, day
  FROM sessions
  CROSS JOIN report
  WHERE day <= report_date
  GROUP BY learner_id, day
  HAVING SUM(minutes) >= 10
),
walk(learner_id, day, report_date, streak, freezes) AS (
  SELECT learner_id, MIN(day), report_date, 1, 0
  FROM studied
  CROSS JOIN report
  GROUP BY learner_id, report_date
  UNION ALL
  SELECT w.learner_id, date(w.day, '+1 day'), w.report_date,
         CASE
           WHEN t.day IS NOT NULL THEN w.streak + 1
           WHEN date(w.day, '+1 day') = w.report_date OR w.freezes > 0 THEN w.streak
           ELSE 0
         END,
         CASE
           WHEN t.day IS NOT NULL THEN MIN(2, w.freezes + ((w.streak + 1) % 7 = 0))
           WHEN date(w.day, '+1 day') = w.report_date THEN w.freezes
           WHEN w.freezes > 0 THEN w.freezes - 1
           ELSE 0
         END
  FROM walk w
  LEFT JOIN studied t ON t.learner_id = w.learner_id AND t.day = date(w.day, '+1 day')
  WHERE w.day < w.report_date
),
summary AS (
  SELECT learner_id, MAX(streak) AS longest
  FROM walk
  GROUP BY learner_id
)
SELECT l.learner_id, l.name,
       COALESCE(w.streak, 0) AS current_streak,
       COALESCE(s.longest, 0) AS longest_streak,
       COALESCE(w.freezes, 0) AS freezes_left
FROM learners l
CROSS JOIN report r
LEFT JOIN walk w ON w.learner_id = l.learner_id AND w.day = r.report_date
LEFT JOIN summary s ON s.learner_id = l.learner_id
ORDER BY current_streak DESC, longest_streak DESC, l.learner_id;
