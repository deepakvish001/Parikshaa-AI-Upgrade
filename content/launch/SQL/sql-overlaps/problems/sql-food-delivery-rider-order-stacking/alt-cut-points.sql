WITH loads AS (
  SELECT o.rider_id, o.picked_at,
         COALESCE(o.dropped_at,
                  (SELECT s.ends_at FROM shifts s
                   WHERE s.rider_id = o.rider_id AND s.starts_at <= o.picked_at AND s.ends_at > o.picked_at)) AS done_at
  FROM orders o
),
points AS (
  SELECT rider_id, starts_at AS at FROM shifts
  UNION
  SELECT rider_id, ends_at FROM shifts
  UNION
  SELECT rider_id, picked_at FROM loads
  UNION
  SELECT rider_id, done_at FROM loads
),
slices AS (
  SELECT rider_id, at AS from_at, LEAD(at) OVER (PARTITION BY rider_id ORDER BY at) AS to_at
  FROM points
),
worked AS (
  SELECT p.rider_id,
         (strftime('%s', p.to_at) - strftime('%s', p.from_at)) / 60 AS minutes,
         (SELECT COUNT(*) FROM loads l
          WHERE l.rider_id = p.rider_id AND l.picked_at <= p.from_at AND l.done_at >= p.to_at) AS carried
  FROM slices p
  WHERE p.to_at IS NOT NULL
    AND EXISTS (SELECT 1 FROM shifts s
                WHERE s.rider_id = p.rider_id AND s.starts_at <= p.from_at AND s.ends_at >= p.to_at)
)
SELECT r.rider_id,
       SUM(CASE WHEN w.carried = 0 THEN w.minutes ELSE 0 END) AS idle_minutes,
       SUM(CASE WHEN w.carried = 1 THEN w.minutes ELSE 0 END) AS single_minutes,
       SUM(CASE WHEN w.carried >= 2 THEN w.minutes ELSE 0 END) AS stacked_minutes,
       COALESCE(MAX(w.carried), 0) AS peak_orders
FROM riders r
LEFT JOIN worked w ON w.rider_id = r.rider_id
GROUP BY r.rider_id
ORDER BY stacked_minutes DESC, r.rider_id;
