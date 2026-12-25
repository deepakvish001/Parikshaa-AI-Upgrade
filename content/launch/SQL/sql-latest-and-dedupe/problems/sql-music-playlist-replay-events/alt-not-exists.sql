WITH open_adds AS (
  SELECT a.playlist_id, a.song_id, MIN(a.event_no) AS joined_at
  FROM events AS a
  WHERE a.action = 'add'
    AND NOT EXISTS (
      SELECT 1
      FROM events AS x
      WHERE x.playlist_id = a.playlist_id
        AND x.event_no > a.event_no
        AND (x.action = 'clear' OR (x.action = 'remove' AND x.song_id = a.song_id))
    )
  GROUP BY a.playlist_id, a.song_id
),
keyed AS (
  SELECT o.playlist_id, o.song_id, o.joined_at,
         COALESCE((
           SELECT MAX(t.event_no)
           FROM events AS t
           WHERE t.playlist_id = o.playlist_id AND t.song_id = o.song_id
             AND t.action = 'top' AND t.event_no > o.joined_at
         ), 0) AS topped_at
  FROM open_adds AS o
)
SELECT k.playlist_id,
       (SELECT COUNT(*)
        FROM keyed AS b
        WHERE b.playlist_id = k.playlist_id
          AND (b.topped_at > k.topped_at
               OR (b.topped_at = k.topped_at AND b.joined_at <= k.joined_at))) AS position,
       k.song_id
FROM keyed AS k
ORDER BY k.playlist_id, position;
