SELECT c.code, c.percent
FROM coupons AS c
WHERE NOT EXISTS (
  SELECT 1
  FROM orders AS o
  WHERE o.coupon_code = c.code
    AND o.status = 'paid'
)
ORDER BY c.percent DESC, c.code;
