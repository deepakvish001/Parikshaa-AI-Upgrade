SELECT substr(meter_code, 1, instr(meter_code, '-') - 1) AS town,
       substr(substr(meter_code, instr(meter_code, '-') + 1), 1,
              instr(substr(meter_code, instr(meter_code, '-') + 1), '-') - 1) AS transformer,
       COUNT(*) AS meters, COALESCE(SUM(units), 0) AS total_units
FROM meters
GROUP BY transformer
ORDER BY total_units DESC, town, transformer;
