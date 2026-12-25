WITH feeder_units AS (
  SELECT f.zone, f.feeder, SUM(s.units) AS units
  FROM feeders AS f
  JOIN supply AS s ON s.feeder_id = f.feeder_id
  WHERE s.bill_date >= '2026-11-01' AND s.bill_date < '2026-12-01'
    AND s.units IS NOT NULL
  GROUP BY f.feeder_id
),
shares AS (
  SELECT zone, feeder, units,
         (SELECT SUM(z.units) FROM feeder_units AS z WHERE z.zone = u.zone) AS zone_units
  FROM feeder_units AS u
),
big AS (
  SELECT zone, feeder, units, zone_units, SUM(units) OVER () AS city_units
  FROM shares
  WHERE 4 * units >= zone_units
)
SELECT zone, feeder, units,
       ROUND(100.0 * units / zone_units, 1) AS zone_pct,
       ROUND(100.0 * units / city_units, 1) AS city_pct
FROM big
WHERE zone_units > 0
ORDER BY zone, units DESC, feeder;
