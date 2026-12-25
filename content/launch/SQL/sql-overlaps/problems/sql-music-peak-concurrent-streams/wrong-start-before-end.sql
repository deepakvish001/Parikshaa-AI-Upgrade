WITH s AS (
  SELECT COALESCE(u.plan, 'free') AS plan, date(x.started_at) AS play_date, x.started_at, x.ended_at
  FROM streams x
  JOIN users u ON u.user_id = x.user_id
  WHERE x.ended_at > x.started_at
),
events AS (
  SELECT plan, play_date, started_at AS at, 1 AS delta FROM s
  UNION ALL
  SELECT plan, play_date, ended_at, -1 FROM s
),
running AS (
  SELECT plan, play_date, at,
         SUM(delta) OVER (PARTITION BY plan, play_date ORDER BY at, delta DESC
                          ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS live
  FROM events
),
ranked AS (
  SELECT plan, play_date, at, live,
         ROW_NUMBER() OVER (PARTITION BY plan, play_date ORDER BY live DESC, at) AS pick
  FROM running
)
SELECT plan, play_date, live AS peak_streams, at AS first_peak_at
FROM ranked
WHERE pick = 1
ORDER BY plan, play_date;
