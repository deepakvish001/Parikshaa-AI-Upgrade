WITH monthly AS (
  SELECT station_id, substr(read_on, 1, 7) AS month, SUM(rain_mm) AS total
  FROM readings
  GROUP BY station_id, substr(read_on, 1, 7)
),
highest AS (
  SELECT month, MAX(total) AS top_total
  FROM monthly
  GROUP BY month
  HAVING MAX(total) > 0
),
wins AS (
  SELECT m.station_id, COUNT(*) AS months_topped,
         MIN(m.month) AS first_month, MAX(m.month) AS last_month
  FROM monthly AS m
  JOIN highest AS h ON h.month = m.month AND h.top_total = m.total
  GROUP BY m.station_id
),
ordered AS (
  SELECT wins.*, RANK() OVER (ORDER BY months_topped DESC) AS place
  FROM wins
)
SELECT s.station_name, o.months_topped, o.first_month, o.last_month
FROM ordered AS o
JOIN stations AS s ON s.station_id = o.station_id
WHERE o.place = 1
ORDER BY s.station_name;
