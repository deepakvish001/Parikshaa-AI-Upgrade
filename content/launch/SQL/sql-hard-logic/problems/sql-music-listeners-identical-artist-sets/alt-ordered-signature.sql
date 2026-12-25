WITH heard AS (
  SELECT DISTINCT listener_id, artist_id
  FROM plays
  WHERE artist_id IS NOT NULL AND ms_played >= 30000
),
ordered AS (
  SELECT listener_id,
         COUNT(*) OVER w AS total,
         group_concat(artist_id, ',') OVER w AS signature,
         ROW_NUMBER() OVER (PARTITION BY listener_id ORDER BY artist_id) AS rn
  FROM heard
  WINDOW w AS (PARTITION BY listener_id ORDER BY artist_id
               ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)
),
one AS (
  SELECT listener_id, total, signature FROM ordered WHERE rn = 1
)
SELECT a.listener_id AS listener_a, b.listener_id AS listener_b, a.total AS artists
FROM one AS a
JOIN one AS b ON b.signature = a.signature AND b.listener_id > a.listener_id
ORDER BY listener_a, listener_b;
