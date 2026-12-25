SELECT substr(ordered_on, 1, 7) AS month,
       COUNT(*) AS orders_count,
       COALESCE(SUM(amount), 0) AS sales
FROM orders
GROUP BY substr(ordered_on, 1, 7)
ORDER BY month;
