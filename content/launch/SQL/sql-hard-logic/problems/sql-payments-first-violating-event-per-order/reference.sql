WITH money AS (
  SELECT event_id, order_id, event_type, amount_paise, event_time
  FROM payment_events
  WHERE status = 'success' AND event_type IN ('capture', 'refund')
),
seen AS (
  SELECT *,
         SUM(event_type = 'capture') OVER w AS captures,
         MAX(CASE WHEN event_type = 'capture' THEN amount_paise END) OVER w AS captured
  FROM money
  WINDOW w AS (PARTITION BY order_id ORDER BY event_time, event_id
               ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)
),
running AS (
  SELECT *,
         SUM(CASE WHEN event_type = 'refund'
                  THEN COALESCE(amount_paise, captured) ELSE 0 END)
           OVER (PARTITION BY order_id ORDER BY event_time, event_id
                 ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS refunded
  FROM seen
),
flagged AS (
  SELECT order_id, event_id, event_time,
         CASE
           WHEN event_type = 'capture' AND captures > 1 THEN 'double_capture'
           WHEN event_type = 'refund' AND captures = 0 THEN 'refund_before_capture'
           WHEN event_type = 'refund' AND refunded > captured THEN 'over_refund'
         END AS violation
  FROM running
),
ranked AS (
  SELECT order_id, event_id, violation,
         ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY event_time, event_id) AS rn
  FROM flagged
  WHERE violation IS NOT NULL
)
SELECT order_id, event_id, violation
FROM ranked
WHERE rn = 1
ORDER BY order_id;
