WITH artist_plays AS (
  SELECT MIN(a.artist_id) AS artist_id, a.name, COUNT(*) AS plays
  FROM plays AS p
  JOIN songs AS s ON s.song_id = p.song_id
  JOIN artists AS a ON a.artist_id = s.artist_id
  WHERE p.seconds >= 30
  GROUP BY a.name
),
overall AS (
  SELECT SUM(plays) AS total
  FROM artist_plays
)
SELECT ap.artist_id, ap.name AS artist, ap.plays,
       ROUND(100.0 * ap.plays / o.total, 1) AS share_pct
FROM artist_plays AS ap
CROSS JOIN overall AS o
WHERE ap.plays * 10 >= o.total
ORDER BY ap.plays DESC, ap.artist_id;
