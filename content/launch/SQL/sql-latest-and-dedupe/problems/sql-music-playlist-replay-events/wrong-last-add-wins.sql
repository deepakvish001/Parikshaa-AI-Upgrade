WITH cleared AS (
  SELECT playlist_id, MAX(event_no) AS cleared_at
  FROM events
  WHERE action = 'clear'
  GROUP BY playlist_id
),
live AS (
  SELECT e.playlist_id, e.song_id, e.action, e.event_no
  FROM events AS e
  LEFT JOIN cleared AS c ON c.playlist_id = e.playlist_id
  WHERE e.event_no > COALESCE(c.cleared_at, 0)
),
removed AS (
  SELECT playlist_id, song_id, MAX(event_no) AS removed_at
  FROM live
  WHERE action = 'remove'
  GROUP BY playlist_id, song_id
),
joined AS (
  SELECT l.playlist_id, l.song_id, MAX(l.event_no) AS joined_at
  FROM live AS l
  LEFT JOIN removed AS r ON r.playlist_id = l.playlist_id AND r.song_id = l.song_id
  WHERE l.action = 'add' AND l.event_no > COALESCE(r.removed_at, 0)
  GROUP BY l.playlist_id, l.song_id
),
topped AS (
  SELECT j.playlist_id, j.song_id, j.joined_at, MAX(t.event_no) AS topped_at
  FROM joined AS j
  LEFT JOIN live AS t
    ON t.playlist_id = j.playlist_id
   AND t.song_id = j.song_id
   AND t.action = 'top'
   AND t.event_no > j.joined_at
  GROUP BY j.playlist_id, j.song_id, j.joined_at
)
SELECT playlist_id,
       ROW_NUMBER() OVER (
         PARTITION BY playlist_id
         ORDER BY topped_at IS NULL, topped_at DESC, joined_at
       ) AS position,
       song_id
FROM topped
ORDER BY playlist_id, position;
