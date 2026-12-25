WITH e AS (
  SELECT checkout_id, step, CAST(strftime('%s', happened_at) AS INTEGER) AS s
  FROM checkout_events
),
w AS (SELECT window_minutes * 60 AS secs FROM funnel_settings),
t AS (
  SELECT checkout_id,
         MIN(CASE WHEN step = 'start' THEN s END) AS a, MIN(CASE WHEN step = 'details' THEN s END) AS b,
         MIN(CASE WHEN step = 'otp' THEN s END) AS c, MIN(CASE WHEN step = 'paid' THEN s END) AS d
  FROM e
  GROUP BY checkout_id
),
r1 AS (SELECT checkout_id FROM t WHERE a IS NOT NULL),
r4 AS (
  SELECT checkout_id FROM t, w
  WHERE b - a BETWEEN 0 AND secs AND c - b BETWEEN 0 AND secs AND d - c BETWEEN 0 AND secs
)
SELECT COALESCE(c.method, 'unknown') AS method,
       COUNT(*) AS started,
       SUM(CASE WHEN c.checkout_id IN (SELECT checkout_id FROM r4) THEN 1 ELSE 0 END) AS completed,
       ROUND(100.0 * SUM(CASE WHEN c.checkout_id IN (SELECT checkout_id FROM r4) THEN 1 ELSE 0 END) / COUNT(*), 1) AS conversion_pct
FROM checkouts c
WHERE c.checkout_id IN (SELECT checkout_id FROM r1)
GROUP BY COALESCE(c.method, 'unknown')
ORDER BY conversion_pct DESC, method;
