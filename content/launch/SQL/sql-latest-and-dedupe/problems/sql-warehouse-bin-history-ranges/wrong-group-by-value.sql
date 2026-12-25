WITH day_end AS (
  SELECT sku, logged_on, bin
  FROM (
    SELECT sku, logged_on, bin,
           ROW_NUMBER() OVER (PARTITION BY sku, logged_on ORDER BY log_id DESC) AS rn
    FROM bin_log
  )
  WHERE rn = 1
),
ranges AS (
  SELECT sku, bin, MIN(logged_on) AS valid_from
  FROM day_end
  GROUP BY sku, bin
)
SELECT sku, bin, valid_from,
       LEAD(valid_from) OVER (PARTITION BY sku ORDER BY valid_from) AS valid_to
FROM ranges
ORDER BY sku, valid_from;
