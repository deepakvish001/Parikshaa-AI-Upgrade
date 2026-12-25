SELECT substr(ordered_on, 1, 7) AS month,
       COUNT(*) AS orders_count,
       SUM(amount) AS sales
FROM orders
GROUP BY month
ORDER BY month;
