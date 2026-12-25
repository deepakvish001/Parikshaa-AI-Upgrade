WITH money AS (
  SELECT t.theatre_id, COALESCE(SUM(s.tickets * s.price), 0) AS takings, COUNT(*) AS shows_run
  FROM theatres AS t
  LEFT JOIN shows AS s ON s.theatre_id = t.theatre_id
  GROUP BY t.theatre_id
),
rating AS (
  SELECT theatre_id, ROUND(AVG(stars), 2) AS avg_stars
  FROM reviews
  GROUP BY theatre_id
),
card AS (
  SELECT t.city, t.theatre_name, m.takings, r.avg_stars, m.shows_run
  FROM theatres AS t
  JOIN money AS m ON m.theatre_id = t.theatre_id
  LEFT JOIN rating AS r ON r.theatre_id = t.theatre_id
)
SELECT city, theatre_name, takings, avg_stars, shows_run,
       RANK() OVER (PARTITION BY city
                    ORDER BY takings DESC, avg_stars DESC, shows_run) AS place
FROM card
ORDER BY city, place, theatre_name;
