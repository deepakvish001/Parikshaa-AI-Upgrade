WITH e AS (
  SELECT DISTINCT user_id, CAST(strftime('%s', happened_at) AS INTEGER) AS s
  FROM app_events
  WHERE happened_at IS NOT NULL
),
starts AS (
  SELECT a.user_id, a.s
  FROM e a
  WHERE NOT EXISTS (SELECT 1 FROM e b WHERE b.user_id = a.user_id AND b.s < a.s AND b.s >= a.s - 1800)
),
tagged AS (
  SELECT e.user_id, e.s, MAX(st.s) AS start_s
  FROM e
  JOIN starts st ON st.user_id = e.user_id AND st.s <= e.s
  GROUP BY e.user_id, e.s
),
h AS (
  SELECT user_id, MAX(s) - start_s AS seconds
  FROM tagged
  GROUP BY user_id, start_s
)
SELECT user_id, COUNT(*) AS sessions, MAX(seconds) AS longest_seconds
FROM h
GROUP BY user_id
ORDER BY user_id;
