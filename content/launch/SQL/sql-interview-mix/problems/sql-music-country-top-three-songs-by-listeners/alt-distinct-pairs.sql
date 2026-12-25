WITH pairs AS (
  SELECT DISTINCT u.country, p.song_id, p.user_id
  FROM users u
  JOIN plays p ON p.user_id = u.user_id
  WHERE u.country IS NOT NULL AND p.seconds >= 30
),
counted AS (
  SELECT country, song_id, COUNT(*) AS listeners FROM pairs GROUP BY country, song_id
),
levels AS (
  SELECT DISTINCT country, listeners FROM counted
)
SELECT c.country,
       (SELECT COUNT(*) FROM levels l WHERE l.country = c.country AND l.listeners >= c.listeners) AS song_rank,
       c.song_id, s.title, c.listeners
FROM counted c
JOIN songs s ON s.song_id = c.song_id
WHERE (SELECT COUNT(*) FROM levels l WHERE l.country = c.country AND l.listeners >= c.listeners) <= 3
ORDER BY c.country, song_rank, s.title, c.song_id;
