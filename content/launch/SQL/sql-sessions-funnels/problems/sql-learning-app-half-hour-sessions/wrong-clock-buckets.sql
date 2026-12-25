WITH h AS (
  SELECT user_id,
         MAX(CAST(strftime('%s', happened_at) AS INTEGER)) - MIN(CAST(strftime('%s', happened_at) AS INTEGER)) AS seconds
  FROM app_events
  WHERE happened_at IS NOT NULL
  GROUP BY user_id, CAST(strftime('%s', happened_at) AS INTEGER) / 1800
)
SELECT user_id, COUNT(*) AS sessions, MAX(seconds) AS longest_seconds
FROM h
GROUP BY user_id
ORDER BY user_id;
