SELECT o.order_id, c.name, c.city, o.amount
FROM orders AS o, customers AS c
WHERE c.customer_id = o.customer_id
  AND o.status = 'paid'
ORDER BY o.amount DESC, o.order_id DESC;
