WITH tally AS (
  SELECT e.playlist_id, e.song_id,
         SUM(e.action = 'add') - SUM(e.action = 'remove') AS balance,
         MIN(CASE WHEN e.action = 'add' THEN e.event_no END) AS joined_at,
         MAX(CASE WHEN e.action = 'top' THEN e.event_no END) AS topped_at
  FROM events AS e
  WHERE e.action <> 'clear'
    AND e.event_no > COALESCE((SELECT MAX(c.event_no) FROM events AS c
                               WHERE c.playlist_id = e.playlist_id AND c.action = 'clear'), 0)
  GROUP BY e.playlist_id, e.song_id
)
SELECT playlist_id,
       ROW_NUMBER() OVER (PARTITION BY playlist_id ORDER BY topped_at IS NULL, topped_at DESC, joined_at) AS position,
       song_id
FROM tally
WHERE balance > 0
ORDER BY playlist_id, position;
