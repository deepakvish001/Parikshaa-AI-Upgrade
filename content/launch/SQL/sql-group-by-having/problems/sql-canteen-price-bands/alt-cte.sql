WITH banded AS (
  SELECT CASE
         WHEN price IS NULL THEN 'unpriced'
         WHEN price <= 30 THEN 'budget'
         WHEN price <= 80 THEN 'regular'
         ELSE 'premium'
       END AS band, price
  FROM menu
)
SELECT band, COUNT(*) AS item_count, MIN(price) AS cheapest, MAX(price) AS dearest
FROM banded
GROUP BY band
ORDER BY item_count DESC, band;
