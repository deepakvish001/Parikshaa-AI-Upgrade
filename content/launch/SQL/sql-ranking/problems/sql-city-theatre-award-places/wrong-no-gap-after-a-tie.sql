WITH money AS (
  SELECT theatre_id, SUM(tickets * price) AS takings, COUNT(*) AS shows_run
  FROM shows
  GROUP BY theatre_id
),
rating AS (
  SELECT theatre_id, ROUND(AVG(stars), 2) AS avg_stars
  FROM reviews
  GROUP BY theatre_id
),
card AS (
  SELECT t.city, t.theatre_name,
         COALESCE(m.takings, 0) AS takings,
         r.avg_stars,
         COALESCE(m.shows_run, 0) AS shows_run
  FROM theatres AS t
  LEFT JOIN money AS m ON m.theatre_id = t.theatre_id
  LEFT JOIN rating AS r ON r.theatre_id = t.theatre_id
)
SELECT city, theatre_name, takings, avg_stars, shows_run,
       DENSE_RANK() OVER (PARTITION BY city
                    ORDER BY takings DESC, avg_stars DESC, shows_run) AS place
FROM card
ORDER BY city, place, theatre_name;
