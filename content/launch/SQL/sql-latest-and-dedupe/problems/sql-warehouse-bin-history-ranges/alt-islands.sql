WITH day_end AS (
  SELECT b.sku, b.logged_on, b.bin
  FROM bin_log AS b
  WHERE NOT EXISTS (
    SELECT 1 FROM bin_log AS later
    WHERE later.sku = b.sku AND later.logged_on = b.logged_on AND later.log_id > b.log_id
  )
),
islands AS (
  SELECT sku, logged_on, bin,
         ROW_NUMBER() OVER (PARTITION BY sku ORDER BY logged_on)
         - ROW_NUMBER() OVER (PARTITION BY sku, bin ORDER BY logged_on) AS island
  FROM day_end
),
ranges AS (
  SELECT sku, bin, MIN(logged_on) AS valid_from
  FROM islands
  GROUP BY sku, bin, island
)
SELECT sku, bin, valid_from,
       LEAD(valid_from) OVER (PARTITION BY sku ORDER BY valid_from) AS valid_to
FROM ranges
ORDER BY sku, valid_from;
