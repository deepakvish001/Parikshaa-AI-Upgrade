SELECT COUNT(*) AS bills,
       COALESCE(SUM(amount + COALESCE(packing_fee, 0)), 0) AS takings
FROM bills
WHERE sold_on >= '2026-12-31';
