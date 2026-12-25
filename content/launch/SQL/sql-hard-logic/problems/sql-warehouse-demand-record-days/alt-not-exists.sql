WITH daily AS MATERIALIZED (
  SELECT sku, picked_on, SUM(units) AS units
  FROM picks
  GROUP BY sku, picked_on
  HAVING SUM(units) IS NOT NULL
),
records AS MATERIALIZED (
  SELECT d.sku, d.picked_on, d.units FROM daily d
  WHERE NOT EXISTS (
    SELECT 1 FROM daily e
    WHERE e.sku = d.sku AND e.picked_on < d.picked_on AND e.units >= d.units
  )
)
SELECT r.sku, r.picked_on AS record_day, r.units, p.units AS previous_units,
       CAST(julianday(r.picked_on) - julianday(p.picked_on) AS INTEGER) AS days_stood
FROM records r
LEFT JOIN records p
  ON p.sku = r.sku
 AND p.picked_on = (SELECT MAX(q.picked_on) FROM records q WHERE q.sku = r.sku AND q.picked_on < r.picked_on)
ORDER BY r.sku, record_day;
