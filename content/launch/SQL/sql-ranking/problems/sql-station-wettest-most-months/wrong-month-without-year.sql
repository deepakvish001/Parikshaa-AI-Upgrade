WITH monthly AS (
  SELECT station_id, strftime('%m', read_on) AS month_no, substr(MIN(read_on), 1, 7) AS month, SUM(rain_mm) AS total
  FROM readings
  GROUP BY station_id, month_no
),
placed AS (
  SELECT station_id, month,
         RANK() OVER (PARTITION BY month_no ORDER BY total DESC) AS place
  FROM monthly
  WHERE total > 0
),
wins AS (
  SELECT station_id, COUNT(*) AS months_topped,
         MIN(month) AS first_month, MAX(month) AS last_month
  FROM placed
  WHERE place = 1
  GROUP BY station_id
)
SELECT s.station_name, w.months_topped, w.first_month, w.last_month
FROM wins AS w
JOIN stations AS s ON s.station_id = w.station_id
WHERE w.months_topped = (SELECT MAX(months_topped) FROM wins)
ORDER BY s.station_name;
