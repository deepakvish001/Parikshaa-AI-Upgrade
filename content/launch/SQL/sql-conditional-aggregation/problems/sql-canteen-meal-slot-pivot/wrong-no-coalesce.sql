SELECT sale_date,
       SUM(CASE WHEN status = 'paid' AND slot = 'breakfast' THEN amount END) AS breakfast,
       SUM(CASE WHEN status = 'paid' AND slot = 'lunch' THEN amount END) AS lunch,
       SUM(CASE WHEN status = 'paid' AND slot = 'snacks' THEN amount END) AS snacks,
       SUM(CASE WHEN status = 'paid' THEN amount END) AS day_total
FROM orders
GROUP BY sale_date
ORDER BY sale_date;
