WITH artist_plays AS (
  SELECT s.artist_id, COUNT(*) AS plays
  FROM songs AS s
  JOIN plays AS p ON p.song_id = s.song_id AND p.seconds >= 30
  GROUP BY s.artist_id
),
with_total AS (
  SELECT artist_id, plays, SUM(plays) OVER () AS total
  FROM artist_plays
)
SELECT w.artist_id, a.name AS artist, w.plays,
       ROUND(100.0 * w.plays / w.total, 1) AS share_pct
FROM with_total AS w
JOIN artists AS a ON a.artist_id = w.artist_id
WHERE 10 * w.plays >= w.total
ORDER BY w.plays DESC, w.artist_id;
