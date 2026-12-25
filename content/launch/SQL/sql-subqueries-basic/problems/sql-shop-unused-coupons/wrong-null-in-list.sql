SELECT code, percent
FROM coupons
WHERE code NOT IN (
  SELECT coupon_code
  FROM orders
  WHERE status = 'paid'
)
ORDER BY percent DESC, code;
