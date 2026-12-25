SELECT r.rider_id,
       r.rider_name,
       COUNT(d.delivery_id) AS drops,
       COALESCE(SUM(d.cash_amount), 0) AS cash
FROM riders AS r
LEFT JOIN deliveries AS d
  ON d.rider_id = r.rider_id
WHERE r.is_active = 1
  AND (d.delivery_id IS NULL OR (d.status = 'delivered' AND d.delivery_date = '2026-02-28'))
GROUP BY r.rider_id, r.rider_name
ORDER BY cash DESC, r.rider_id;
