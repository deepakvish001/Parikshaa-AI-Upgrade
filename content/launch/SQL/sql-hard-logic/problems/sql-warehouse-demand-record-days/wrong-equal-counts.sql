WITH daily AS (
  SELECT sku, picked_on, SUM(units) AS units
  FROM picks
  GROUP BY sku, picked_on
  HAVING SUM(units) IS NOT NULL
),
marked AS (
  SELECT sku, picked_on, units,
         MAX(units) OVER (PARTITION BY sku ORDER BY picked_on
                          ROWS BETWEEN UNBOUNDED PRECEDING AND 1 PRECEDING) AS best_before
  FROM daily
),
records AS (
  SELECT sku, picked_on, units FROM marked
  WHERE best_before IS NULL OR units >= best_before
)
SELECT sku, picked_on AS record_day, units,
       LAG(units) OVER w AS previous_units,
       CAST(julianday(picked_on) - julianday(LAG(picked_on) OVER w) AS INTEGER) AS days_stood
FROM records
WINDOW w AS (PARTITION BY sku ORDER BY picked_on)
ORDER BY sku, record_day;
