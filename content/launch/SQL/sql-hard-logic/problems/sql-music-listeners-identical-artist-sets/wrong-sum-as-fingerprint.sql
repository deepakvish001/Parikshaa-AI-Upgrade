WITH shape AS (
  SELECT listener_id,
         COUNT(DISTINCT artist_id) AS total,
         SUM(DISTINCT artist_id) AS id_sum
  FROM plays
  WHERE artist_id IS NOT NULL AND ms_played >= 30000
  GROUP BY listener_id
)
SELECT a.listener_id AS listener_a, b.listener_id AS listener_b, a.total AS artists
FROM shape AS a
JOIN shape AS b
  ON b.total = a.total AND b.id_sum = a.id_sum AND b.listener_id > a.listener_id
ORDER BY listener_a, listener_b;
