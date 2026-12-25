SELECT COUNT(*) AS bills,
       SUM(amount) + SUM(COALESCE(packing_fee, 0)) AS takings
FROM bills
WHERE sold_on = '2026-12-31';
