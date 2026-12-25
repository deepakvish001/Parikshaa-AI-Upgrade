WITH money AS (
  SELECT event_id, order_id, event_type, amount_paise, event_time
  FROM payment_events
  WHERE status = 'success' AND event_type IN ('capture', 'refund')
),
first_capture AS (
  SELECT order_id, event_id, amount_paise, event_time
  FROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY order_id
                                     ORDER BY event_time, event_id) AS rn
        FROM money WHERE event_type = 'capture')
  WHERE rn = 1
),
flagged AS (
  SELECT m.order_id, m.event_id, m.event_time,
         CASE
           WHEN m.event_type = 'capture' AND m.event_id <> c.event_id THEN 'double_capture'
           WHEN m.event_type = 'capture' THEN NULL
           WHEN c.event_id IS NULL
             OR (m.event_time, m.event_id) < (c.event_time, c.event_id) THEN 'refund_before_capture'
           WHEN (SELECT SUM(COALESCE(r.amount_paise, c.amount_paise))
                 FROM money AS r
                 WHERE r.order_id = m.order_id AND r.event_type = 'refund'
                   AND (r.event_time, r.event_id) <= (m.event_time, m.event_id))
                > c.amount_paise THEN 'over_refund'
         END AS violation
  FROM money AS m
  LEFT JOIN first_capture AS c ON c.order_id = m.order_id
)
SELECT f.order_id, f.event_id, f.violation
FROM flagged AS f
WHERE f.violation IS NOT NULL
  AND NOT EXISTS (SELECT 1 FROM flagged AS e
                  WHERE e.order_id = f.order_id AND e.violation IS NOT NULL
                    AND (e.event_time, e.event_id) < (f.event_time, f.event_id))
ORDER BY f.order_id;
