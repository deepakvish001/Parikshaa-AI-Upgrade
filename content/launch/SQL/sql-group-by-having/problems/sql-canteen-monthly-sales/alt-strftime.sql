SELECT strftime('%Y-%m', ordered_on) AS month,
       COUNT(order_id) AS orders_count,
       COALESCE(SUM(amount), 0) AS sales
FROM orders
GROUP BY month
ORDER BY month;
