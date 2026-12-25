WITH placed AS (
  SELECT area, meter_no, units,
         RANK() OVER (PARTITION BY area ORDER BY units DESC) AS place,
         COUNT(*) OVER (PARTITION BY area) AS homes
  FROM meters
)
SELECT area, meter_no, units
FROM placed
WHERE units IS NOT NULL AND (place - 1) * 5 < homes
ORDER BY area, units DESC, meter_no;
