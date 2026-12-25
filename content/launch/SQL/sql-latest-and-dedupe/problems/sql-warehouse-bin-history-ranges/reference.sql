WITH day_end AS (
  SELECT sku, logged_on, bin
  FROM (
    SELECT sku, logged_on, bin,
           ROW_NUMBER() OVER (PARTITION BY sku, logged_on ORDER BY log_id DESC) AS rn
    FROM bin_log
  )
  WHERE rn = 1
),
marked AS (
  SELECT sku, logged_on, bin,
         LAG(bin) OVER w AS prev_bin,
         ROW_NUMBER() OVER w AS seq
  FROM day_end
  WINDOW w AS (PARTITION BY sku ORDER BY logged_on)
),
changes AS (
  SELECT sku, logged_on, bin
  FROM marked
  WHERE seq = 1 OR bin IS NOT prev_bin
)
SELECT sku, bin, logged_on AS valid_from,
       LEAD(logged_on) OVER (PARTITION BY sku ORDER BY logged_on) AS valid_to
FROM changes
ORDER BY sku, valid_from;
