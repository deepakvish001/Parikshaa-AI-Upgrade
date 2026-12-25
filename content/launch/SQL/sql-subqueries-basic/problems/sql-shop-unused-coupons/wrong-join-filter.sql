SELECT DISTINCT c.code, c.percent
FROM coupons AS c
LEFT JOIN orders AS o ON o.coupon_code = c.code
WHERE o.order_id IS NULL OR o.status = 'cancelled'
ORDER BY c.percent DESC, c.code;
