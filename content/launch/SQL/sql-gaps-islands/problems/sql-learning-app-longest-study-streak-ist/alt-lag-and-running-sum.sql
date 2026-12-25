WITH days AS (
  SELECT learner, date(started_at, '+5 hours', '+30 minutes') AS day
  FROM study_events
  GROUP BY learner, day
  HAVING SUM(minutes) >= 10
),
flagged AS (
  SELECT learner, day,
         CASE WHEN LAG(day) OVER (PARTITION BY learner ORDER BY day) = date(day, '-1 day') THEN 0 ELSE 1 END AS is_start
  FROM days
),
numbered AS (
  SELECT learner, day, SUM(is_start) OVER (PARTITION BY learner ORDER BY day) AS streak_no
  FROM flagged
),
streaks AS (
  SELECT learner, COUNT(*) AS len, MIN(day) AS first_day, MAX(day) AS last_day
  FROM numbered
  GROUP BY learner, streak_no
)
SELECT s.learner, s.len AS longest_days, s.first_day AS streak_start, s.last_day AS streak_end
FROM streaks s
WHERE NOT EXISTS (
  SELECT 1 FROM streaks t
  WHERE t.learner = s.learner AND (t.len > s.len OR (t.len = s.len AND t.first_day > s.first_day))
)
ORDER BY longest_days DESC, s.learner;
