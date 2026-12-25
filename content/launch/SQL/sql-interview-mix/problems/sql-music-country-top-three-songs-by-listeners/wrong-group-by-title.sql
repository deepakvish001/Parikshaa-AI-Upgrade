WITH counted AS (
  SELECT u.country, s.title, MIN(p.song_id) AS song_id, COUNT(DISTINCT p.user_id) AS listeners
  FROM plays p
  JOIN users u ON u.user_id = p.user_id
  JOIN songs s ON s.song_id = p.song_id
  WHERE u.country IS NOT NULL
    AND p.seconds >= 30
  GROUP BY u.country, s.title
),
ranked AS (
  SELECT country, song_id, listeners,
         DENSE_RANK() OVER (PARTITION BY country ORDER BY listeners DESC) AS song_rank
  FROM counted
)
SELECT r.country, r.song_rank, r.song_id, s.title, r.listeners
FROM ranked r
JOIN songs s ON s.song_id = r.song_id
WHERE r.song_rank <= 3
ORDER BY r.country, r.song_rank, s.title, r.song_id;
