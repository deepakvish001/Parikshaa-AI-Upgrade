WITH s AS (
  SELECT x.stream_id, COALESCE(u.plan, 'free') AS plan, date(x.started_at) AS play_date, x.started_at, x.ended_at
  FROM streams x
  JOIN users u ON u.user_id = x.user_id
  WHERE x.ended_at > x.started_at
),
per_stream AS (
  SELECT a.plan, a.play_date, COUNT(*) AS live, MAX(b.started_at) AS at
  FROM s a
  JOIN s b
    ON b.plan = a.plan AND b.play_date = a.play_date
   AND b.started_at < a.ended_at AND a.started_at < b.ended_at
  GROUP BY a.stream_id
),
ranked AS (
  SELECT plan, play_date, at, live,
         ROW_NUMBER() OVER (PARTITION BY plan, play_date ORDER BY live DESC, at) AS pick
  FROM per_stream
)
SELECT plan, play_date, live AS peak_streams, at AS first_peak_at
FROM ranked
WHERE pick = 1
ORDER BY plan, play_date;
