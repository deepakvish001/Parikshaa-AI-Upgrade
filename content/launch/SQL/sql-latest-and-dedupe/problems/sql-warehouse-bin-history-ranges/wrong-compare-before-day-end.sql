WITH marked AS (
  SELECT sku, logged_on, log_id, bin,
         LAG(bin) OVER w AS prev_bin,
         ROW_NUMBER() OVER w AS seq
  FROM bin_log
  WINDOW w AS (PARTITION BY sku ORDER BY logged_on, log_id)
),
changes AS (
  SELECT sku, logged_on, bin
  FROM (
    SELECT sku, logged_on, bin,
           ROW_NUMBER() OVER (PARTITION BY sku, logged_on ORDER BY log_id DESC) AS rn
    FROM marked
    WHERE seq = 1 OR bin IS NOT prev_bin
  )
  WHERE rn = 1
)
SELECT sku, bin, logged_on AS valid_from,
       LEAD(logged_on) OVER (PARTITION BY sku ORDER BY logged_on) AS valid_to
FROM changes
ORDER BY sku, valid_from;
