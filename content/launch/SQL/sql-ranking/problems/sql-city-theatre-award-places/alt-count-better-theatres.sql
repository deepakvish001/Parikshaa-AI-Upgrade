WITH card AS MATERIALIZED (
  SELECT t.theatre_id, t.city, t.theatre_name,
         (SELECT COALESCE(SUM(s.tickets * s.price), 0) FROM shows AS s WHERE s.theatre_id = t.theatre_id) AS takings,
         (SELECT ROUND(AVG(r.stars), 2) FROM reviews AS r WHERE r.theatre_id = t.theatre_id) AS avg_stars,
         (SELECT COUNT(*) FROM shows AS s WHERE s.theatre_id = t.theatre_id) AS shows_run
  FROM theatres AS t
)
SELECT c.city, c.theatre_name, c.takings, c.avg_stars, c.shows_run,
       1 + (SELECT COUNT(*) FROM card AS o
            WHERE o.city = c.city
              AND (o.takings > c.takings
                   OR (o.takings = c.takings AND COALESCE(o.avg_stars, 0) > COALESCE(c.avg_stars, 0))
                   OR (o.takings = c.takings AND COALESCE(o.avg_stars, 0) = COALESCE(c.avg_stars, 0)
                       AND o.shows_run < c.shows_run))) AS place
FROM card AS c
ORDER BY c.city, place, c.theatre_name;
