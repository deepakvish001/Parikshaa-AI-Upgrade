SELECT COUNT(*) AS bills,
       COALESCE(SUM(amount), 0) + COALESCE(SUM(packing_fee), 0) AS takings
FROM bills
WHERE sold_on = '2026-12-31';
