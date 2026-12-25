SELECT r.rider_id,
       r.rider_name,
       (SELECT COUNT(*) FROM deliveries AS d
         WHERE d.rider_id = r.rider_id AND d.status = 'delivered' AND d.delivery_date = '2026-02-28') AS drops,
       (SELECT COALESCE(SUM(cash_amount), 0) FROM deliveries AS d
         WHERE d.rider_id = r.rider_id AND d.status = 'delivered' AND d.delivery_date = '2026-02-28') AS cash
FROM riders AS r
WHERE r.is_active = 1
ORDER BY cash DESC, r.rider_id;
