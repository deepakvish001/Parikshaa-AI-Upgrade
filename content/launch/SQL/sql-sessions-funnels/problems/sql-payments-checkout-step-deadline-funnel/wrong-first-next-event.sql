WITH e AS (
  SELECT checkout_id, step, CAST(strftime('%s', happened_at) AS INTEGER) AS s
  FROM checkout_events
),
w AS (SELECT window_minutes * 60 AS secs FROM funnel_settings),
r1 AS (SELECT checkout_id, MIN(s) AS s FROM e WHERE step = 'start' GROUP BY checkout_id),
r2 AS (
  SELECT p.checkout_id, MIN(e.s) AS s
  FROM r1 p
  JOIN e ON e.checkout_id = p.checkout_id AND e.step = 'details' AND e.s >= p.s
  CROSS JOIN w
  GROUP BY p.checkout_id, p.s, w.secs
  HAVING MIN(e.s) - p.s <= w.secs
),
r3 AS (
  SELECT p.checkout_id, MIN(e.s) AS s
  FROM r2 p
  JOIN e ON e.checkout_id = p.checkout_id AND e.step = 'otp' AND e.s >= p.s
  CROSS JOIN w
  GROUP BY p.checkout_id, p.s, w.secs
  HAVING MIN(e.s) - p.s <= w.secs
),
r4 AS (
  SELECT p.checkout_id, MIN(e.s) AS s
  FROM r3 p
  JOIN e ON e.checkout_id = p.checkout_id AND e.step = 'paid' AND e.s >= p.s
  CROSS JOIN w
  GROUP BY p.checkout_id, p.s, w.secs
  HAVING MIN(e.s) - p.s <= w.secs
)
SELECT COALESCE(c.method, 'unknown') AS method,
       COUNT(*) AS started,
       SUM(CASE WHEN c.checkout_id IN (SELECT checkout_id FROM r4) THEN 1 ELSE 0 END) AS completed,
       ROUND(100.0 * SUM(CASE WHEN c.checkout_id IN (SELECT checkout_id FROM r4) THEN 1 ELSE 0 END) / COUNT(*), 1) AS conversion_pct
FROM checkouts c
WHERE c.checkout_id IN (SELECT checkout_id FROM r1)
GROUP BY COALESCE(c.method, 'unknown')
ORDER BY conversion_pct DESC, method;
