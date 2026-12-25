WITH cut AS (
  SELECT substr(meter_code, 1, instr(meter_code, '-') - 1) AS town,
         substr(meter_code, instr(meter_code, '-') + 1) AS rest,
         units
  FROM meters
),
parts AS (
  SELECT town, substr(rest, 1, instr(rest, '-') - 1) AS transformer, units
  FROM cut
)
SELECT town, transformer, COUNT(units) AS meters, COALESCE(SUM(units), 0) AS total_units
FROM parts
GROUP BY town, transformer
ORDER BY total_units DESC, town, transformer;
