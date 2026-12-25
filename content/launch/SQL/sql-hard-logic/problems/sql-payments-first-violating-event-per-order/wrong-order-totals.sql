WITH totals AS (
  SELECT order_id,
         SUM(event_type = 'capture') AS captures,
         COALESCE(SUM(CASE WHEN event_type = 'capture' THEN amount_paise END), 0) AS captured,
         COALESCE(SUM(CASE WHEN event_type = 'refund' THEN amount_paise END), 0) AS refunded,
         MAX(CASE WHEN event_type = 'capture' THEN event_id END) AS last_capture,
         MAX(CASE WHEN event_type = 'refund' THEN event_id END) AS last_refund
  FROM payment_events
  WHERE status = 'success'
  GROUP BY order_id
)
SELECT order_id,
       CASE WHEN captures > 1 THEN last_capture ELSE last_refund END AS event_id,
       CASE WHEN captures > 1 THEN 'double_capture'
            WHEN captures = 0 THEN 'refund_before_capture'
            ELSE 'over_refund' END AS violation
FROM totals
WHERE captures > 1 OR refunded > captured
ORDER BY order_id;
