SELECT code, percent
FROM coupons
WHERE code NOT IN (
  SELECT coupon_code
  FROM orders
  WHERE coupon_code IS NOT NULL
)
ORDER BY percent DESC, code;
