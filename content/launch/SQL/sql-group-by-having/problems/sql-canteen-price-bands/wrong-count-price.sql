SELECT CASE
         WHEN price IS NULL THEN 'unpriced'
         WHEN price <= 30 THEN 'budget'
         WHEN price <= 80 THEN 'regular'
         ELSE 'premium'
       END AS band,
       COUNT(price) AS item_count,
       MIN(price) AS cheapest,
       MAX(price) AS dearest
FROM menu
GROUP BY band
ORDER BY item_count DESC, band;
