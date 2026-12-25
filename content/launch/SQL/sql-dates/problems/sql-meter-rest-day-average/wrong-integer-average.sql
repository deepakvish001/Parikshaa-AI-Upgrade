WITH tagged AS (
  SELECT meter_no, units,
         CASE WHEN strftime('%w', read_date) IN ('0', '6')
                OR EXISTS (SELECT 1 FROM holidays h WHERE h.holiday_date = r.read_date)
              THEN 1 ELSE 0 END AS is_rest
  FROM readings r
)
SELECT meter_no,
       ROUND(SUM(CASE WHEN is_rest = 0 THEN units END) / COUNT(CASE WHEN is_rest = 0 THEN units END), 2) AS working_avg,
       ROUND(SUM(CASE WHEN is_rest = 1 THEN units END) / COUNT(CASE WHEN is_rest = 1 THEN units END), 2) AS rest_avg
FROM tagged
GROUP BY meter_no
ORDER BY meter_no;
