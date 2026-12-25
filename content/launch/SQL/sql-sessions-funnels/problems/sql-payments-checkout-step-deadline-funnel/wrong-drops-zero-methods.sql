WITH e AS (
  SELECT checkout_id, step, CAST(strftime('%s', happened_at) AS INTEGER) AS s
  FROM checkout_events
),
w AS (SELECT window_minutes * 60 AS secs FROM funnel_settings),
r1 AS (SELECT checkout_id, s FROM e WHERE step = 'start'),
r2 AS (
  SELECT DISTINCT e.checkout_id, e.s
  FROM r1 p
  JOIN e ON e.checkout_id = p.checkout_id AND e.step = 'details' AND e.s >= p.s
  CROSS JOIN w
  WHERE e.s - p.s <= w.secs
),
r3 AS (
  SELECT DISTINCT e.checkout_id, e.s
  FROM r2 p
  JOIN e ON e.checkout_id = p.checkout_id AND e.step = 'otp' AND e.s >= p.s
  CROSS JOIN w
  WHERE e.s - p.s <= w.secs
),
r4 AS (
  SELECT DISTINCT e.checkout_id, e.s
  FROM r3 p
  JOIN e ON e.checkout_id = p.checkout_id AND e.step = 'paid' AND e.s >= p.s
  CROSS JOIN w
  WHERE e.s - p.s <= w.secs
)
SELECT COALESCE(c.method, 'unknown') AS method,
       (SELECT COUNT(DISTINCT c2.checkout_id) FROM checkouts c2 JOIN r1 ON r1.checkout_id = c2.checkout_id
        WHERE COALESCE(c2.method, 'unknown') = COALESCE(c.method, 'unknown')) AS started,
       COUNT(DISTINCT c.checkout_id) AS completed,
       ROUND(100.0 * COUNT(DISTINCT c.checkout_id) /
             (SELECT COUNT(DISTINCT c2.checkout_id) FROM checkouts c2 JOIN r1 ON r1.checkout_id = c2.checkout_id
              WHERE COALESCE(c2.method, 'unknown') = COALESCE(c.method, 'unknown')), 1) AS conversion_pct
FROM checkouts c
JOIN r4 ON r4.checkout_id = c.checkout_id
GROUP BY COALESCE(c.method, 'unknown')
ORDER BY conversion_pct DESC, method;
