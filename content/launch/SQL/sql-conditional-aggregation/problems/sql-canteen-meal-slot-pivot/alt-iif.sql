SELECT sale_date,
       SUM(IIF(status = 'paid' AND slot = 'breakfast', COALESCE(amount, 0), 0)) AS breakfast,
       SUM(IIF(status = 'paid' AND slot = 'lunch', COALESCE(amount, 0), 0)) AS lunch,
       SUM(IIF(status = 'paid' AND slot = 'snacks', COALESCE(amount, 0), 0)) AS snacks,
       SUM(IIF(status = 'paid', COALESCE(amount, 0), 0)) AS day_total
FROM orders
GROUP BY sale_date
ORDER BY sale_date;
