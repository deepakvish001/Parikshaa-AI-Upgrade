WITH fu AS (
  SELECT f.zone, f.feeder, SUM(s.units) AS units
  FROM feeders AS f
  JOIN supply AS s ON s.feeder_id = f.feeder_id
  WHERE strftime('%Y-%m', s.bill_date) = '2026-11' AND s.units IS NOT NULL
  GROUP BY f.feeder_id
),
zt AS (SELECT zone, SUM(units) AS zone_units FROM fu GROUP BY zone),
ct AS (SELECT SUM(units) AS city_units FROM fu)
SELECT fu.zone, fu.feeder, fu.units,
       ROUND(100.0 * fu.units / zt.zone_units, 1) AS zone_pct,
       ROUND(100.0 * fu.units / ct.city_units, 1) AS city_pct
FROM fu
JOIN zt ON zt.zone = fu.zone
CROSS JOIN ct
WHERE zt.zone_units > 0 AND fu.units * 4 >= zt.zone_units
ORDER BY fu.zone, fu.units DESC, fu.feeder;
