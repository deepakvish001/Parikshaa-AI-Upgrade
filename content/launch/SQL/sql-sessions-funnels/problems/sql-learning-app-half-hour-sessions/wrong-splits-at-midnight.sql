WITH e AS (
  SELECT user_id, CAST(strftime('%s', happened_at) AS INTEGER) AS s
  FROM app_events
  WHERE happened_at IS NOT NULL
),
f AS (
  SELECT user_id, s,
         CASE WHEN s - LAG(s) OVER (PARTITION BY user_id, date(s, 'unixepoch') ORDER BY s) <= 1800 THEN 0 ELSE 1 END AS starts
  FROM e
),
g AS (
  SELECT user_id, s,
         SUM(starts) OVER (PARTITION BY user_id ORDER BY s ROWS UNBOUNDED PRECEDING) AS session_no
  FROM f
),
h AS (
  SELECT user_id, MAX(s) - MIN(s) AS seconds
  FROM g
  GROUP BY user_id, session_no
)
SELECT user_id, COUNT(*) AS sessions, MAX(seconds) AS longest_seconds
FROM h
GROUP BY user_id
ORDER BY user_id;
