WITH ordered AS (
  SELECT p.play_id, p.listener_id, t.artist_id, n.name AS band,
         ROW_NUMBER() OVER (PARTITION BY p.listener_id ORDER BY p.played_at, p.play_id) AS pos,
         ROW_NUMBER() OVER (PARTITION BY p.listener_id, n.name ORDER BY p.played_at, p.play_id) AS pos_in_artist
  FROM plays p
  JOIN tracks t ON t.track_id = p.track_id
  LEFT JOIN artists n ON n.artist_id = t.artist_id
),
streaks AS (
  SELECT listener_id, MIN(artist_id) AS artist_id, COUNT(*) AS streak_len, MIN(pos) AS first_pos, MAX(pos) AS last_pos
  FROM ordered
  WHERE artist_id IS NOT NULL
  GROUP BY listener_id, band, pos - pos_in_artist
),
ranked AS (
  SELECT *, RANK() OVER (PARTITION BY listener_id ORDER BY streak_len DESC) AS place
  FROM streaks
)
SELECT r.listener_id, l.name AS listener_name, a.name AS artist_name, r.streak_len,
       f.play_id AS first_play_id, z.play_id AS last_play_id
FROM ranked r
JOIN listeners l ON l.listener_id = r.listener_id
JOIN artists a ON a.artist_id = r.artist_id
JOIN ordered f ON f.listener_id = r.listener_id AND f.pos = r.first_pos
JOIN ordered z ON z.listener_id = r.listener_id AND z.pos = r.last_pos
WHERE r.place = 1
ORDER BY r.listener_id, r.first_pos;
