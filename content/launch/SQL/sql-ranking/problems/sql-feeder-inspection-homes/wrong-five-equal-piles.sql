WITH piles AS (
  SELECT area, meter_no, units,
         NTILE(5) OVER (PARTITION BY area ORDER BY units DESC, meter_no) AS pile
  FROM meters
  WHERE units IS NOT NULL
)
SELECT area, meter_no, units
FROM piles
WHERE pile = 1
ORDER BY area, units DESC, meter_no;
