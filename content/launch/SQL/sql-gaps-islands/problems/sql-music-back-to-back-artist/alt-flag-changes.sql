WITH ordered AS (
  SELECT p.play_id, p.listener_id, t.artist_id,
         ROW_NUMBER() OVER w AS pos,
         LAG(t.artist_id) OVER w AS prev_artist
  FROM plays p
  JOIN tracks t ON t.track_id = p.track_id
  WINDOW w AS (PARTITION BY p.listener_id ORDER BY p.played_at, p.play_id)
),
labelled AS (
  SELECT *, SUM(artist_id IS NOT prev_artist) OVER (PARTITION BY listener_id ORDER BY pos) AS island
  FROM ordered
),
streaks AS (
  SELECT listener_id, artist_id, COUNT(*) AS streak_len, MIN(pos) AS first_pos, MAX(pos) AS last_pos
  FROM labelled
  WHERE artist_id IS NOT NULL
  GROUP BY listener_id, island, artist_id
),
best AS (
  SELECT *, MAX(streak_len) OVER (PARTITION BY listener_id) AS longest
  FROM streaks
)
SELECT b.listener_id, l.name AS listener_name, a.name AS artist_name, b.streak_len,
       f.play_id AS first_play_id, z.play_id AS last_play_id
FROM best b
JOIN listeners l ON l.listener_id = b.listener_id
JOIN artists a ON a.artist_id = b.artist_id
JOIN labelled f ON f.listener_id = b.listener_id AND f.pos = b.first_pos
JOIN labelled z ON z.listener_id = b.listener_id AND z.pos = b.last_pos
WHERE b.streak_len = b.longest
ORDER BY b.listener_id, b.first_pos;
