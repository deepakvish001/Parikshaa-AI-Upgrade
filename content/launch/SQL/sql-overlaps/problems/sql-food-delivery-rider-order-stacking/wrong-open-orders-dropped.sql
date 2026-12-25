WITH loads AS (
  SELECT o.rider_id, o.picked_at, COALESCE(o.dropped_at, s.ends_at) AS done_at
  FROM (SELECT * FROM orders WHERE dropped_at IS NOT NULL) o
  JOIN shifts s
    ON s.rider_id = o.rider_id AND o.picked_at >= s.starts_at AND o.picked_at < s.ends_at
),
events AS (
  SELECT rider_id, starts_at AS at, 1 AS duty, 0 AS bag FROM shifts
  UNION ALL
  SELECT rider_id, ends_at, -1, 0 FROM shifts
  UNION ALL
  SELECT rider_id, picked_at, 0, 1 FROM loads
  UNION ALL
  SELECT rider_id, done_at, 0, -1 FROM loads
),
segments AS (
  SELECT rider_id,
         SUM(duty) OVER w AS on_duty,
         SUM(bag) OVER w AS carried,
         (CAST(strftime('%s', LEAD(at) OVER w) AS INTEGER) - CAST(strftime('%s', at) AS INTEGER)) / 60 AS minutes
  FROM events
  WINDOW w AS (PARTITION BY rider_id ORDER BY at, duty, bag
               ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)
),
worked AS (
  SELECT rider_id, carried, minutes
  FROM segments
  WHERE on_duty > 0 AND minutes > 0
)
SELECT r.rider_id,
       COALESCE(SUM(CASE WHEN w.carried = 0 THEN w.minutes END), 0) AS idle_minutes,
       COALESCE(SUM(CASE WHEN w.carried = 1 THEN w.minutes END), 0) AS single_minutes,
       COALESCE(SUM(CASE WHEN w.carried >= 2 THEN w.minutes END), 0) AS stacked_minutes,
       COALESCE(MAX(w.carried), 0) AS peak_orders
FROM riders r
LEFT JOIN worked w ON w.rider_id = r.rider_id
GROUP BY r.rider_id
ORDER BY stacked_minutes DESC, r.rider_id;
