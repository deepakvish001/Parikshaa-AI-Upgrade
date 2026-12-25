WITH days AS (
  SELECT learner, date(started_at, '+330 minutes') AS day
  FROM study_events
  GROUP BY learner, day
  HAVING SUM(minutes) >= 10
),
numbered AS (
  SELECT learner, day,
         CAST(strftime('%d', day) AS INTEGER) - ROW_NUMBER() OVER (PARTITION BY learner ORDER BY day) AS grp
  FROM days
),
streaks AS (
  SELECT learner, COUNT(*) AS len, MIN(day) AS first_day, MAX(day) AS last_day
  FROM numbered
  GROUP BY learner, grp
),
ranked AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY learner ORDER BY len DESC, first_day DESC) AS rn
  FROM streaks
)
SELECT learner, len AS longest_days, first_day AS streak_start, last_day AS streak_end
FROM ranked
WHERE rn = 1
ORDER BY longest_days DESC, learner;
