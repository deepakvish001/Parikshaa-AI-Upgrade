WITH heard AS (
  SELECT DISTINCT listener_id, artist_id
  FROM plays
  WHERE artist_id IS NOT NULL AND ms_played >= 30000
),
sized AS (
  SELECT listener_id, artist_id,
         COUNT(*) OVER (PARTITION BY listener_id) AS total
  FROM heard
)
SELECT a.listener_id AS listener_a,
       b.listener_id AS listener_b,
       a.total AS artists
FROM sized AS a
JOIN sized AS b
  ON b.artist_id = a.artist_id
 AND b.total = a.total
 AND b.listener_id > a.listener_id
GROUP BY a.listener_id, b.listener_id, a.total
HAVING COUNT(*) = a.total
ORDER BY listener_a, listener_b;
