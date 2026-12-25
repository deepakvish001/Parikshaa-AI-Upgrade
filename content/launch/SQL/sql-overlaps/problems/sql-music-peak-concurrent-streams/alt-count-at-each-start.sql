WITH s AS (
  SELECT x.stream_id, COALESCE(u.plan, 'free') AS plan, date(x.started_at) AS play_date, x.started_at, x.ended_at
  FROM streams x
  JOIN users u ON u.user_id = x.user_id
  WHERE x.ended_at > x.started_at
),
at_start AS (
  SELECT a.plan, a.play_date, a.started_at, COUNT(*) AS live
  FROM s a
  JOIN s b
    ON b.plan = a.plan AND b.play_date = a.play_date
   AND b.started_at <= a.started_at AND b.ended_at > a.started_at
  GROUP BY a.stream_id
),
peaks AS (
  SELECT plan, play_date, MAX(live) AS peak_streams
  FROM at_start
  GROUP BY plan, play_date
)
SELECT p.plan, p.play_date, p.peak_streams, MIN(a.started_at) AS first_peak_at
FROM peaks p
JOIN at_start a ON a.plan = p.plan AND a.play_date = p.play_date AND a.live = p.peak_streams
GROUP BY p.plan, p.play_date
ORDER BY p.plan, p.play_date;
