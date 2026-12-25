SELECT sale_date,
       COALESCE(SUM(CASE WHEN status = 'paid' AND slot = 'breakfast' THEN amount END), 0) AS breakfast,
       COALESCE(SUM(CASE WHEN status = 'paid' AND slot = 'lunch' THEN amount END), 0) AS lunch,
       COALESCE(SUM(CASE WHEN status = 'paid' AND slot = 'snacks' THEN amount END), 0) AS snacks,
       COALESCE(SUM(CASE WHEN status = 'paid' AND slot IN ('breakfast', 'lunch', 'snacks') THEN amount END), 0) AS day_total
FROM orders
GROUP BY sale_date
ORDER BY sale_date;
