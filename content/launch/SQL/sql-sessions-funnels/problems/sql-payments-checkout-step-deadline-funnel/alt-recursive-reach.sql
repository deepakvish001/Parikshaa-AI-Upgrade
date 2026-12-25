WITH RECURSIVE steps(n, step) AS (VALUES (1, 'start'), (2, 'details'), (3, 'otp'), (4, 'paid')),
e AS (
  SELECT ev.checkout_id, st.n, CAST(strftime('%s', ev.happened_at) AS INTEGER) AS s
  FROM checkout_events ev
  JOIN steps st ON st.step = ev.step
),
reach(checkout_id, n, s) AS (
  SELECT checkout_id, n, s FROM e WHERE n = 1
  UNION
  SELECT e.checkout_id, e.n, e.s
  FROM reach r
  JOIN e ON e.checkout_id = r.checkout_id AND e.n = r.n + 1 AND e.s >= r.s
  WHERE e.s - r.s <= (SELECT window_minutes * 60 FROM funnel_settings)
),
per AS (
  SELECT checkout_id, MAX(n = 4) AS done
  FROM reach
  GROUP BY checkout_id
)
SELECT COALESCE(c.method, 'unknown') AS method, COUNT(*) AS started, SUM(per.done) AS completed,
       ROUND(100.0 * SUM(per.done) / COUNT(*), 1) AS conversion_pct
FROM per
JOIN checkouts c ON c.checkout_id = per.checkout_id
GROUP BY COALESCE(c.method, 'unknown')
ORDER BY conversion_pct DESC, method;
