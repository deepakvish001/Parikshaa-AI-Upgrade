WITH RECURSIVE links(src, dst) AS (
  SELECT DISTINCT a.artist_id, b.artist_id
  FROM credits a
  JOIN credits b ON b.track_id = a.track_id AND b.artist_id <> a.artist_id
  JOIN tracks t ON t.track_id = a.track_id
  WHERE t.released_on IS NOT NULL
),
walk(artist_id, degree, path) AS (
  SELECT artist_id, 0, ',' || artist_id || ',' FROM radio_seed
  UNION ALL
  SELECT l.dst, w.degree + 1, w.path || l.dst || ','
  FROM walk w
  JOIN links l ON l.src = w.artist_id
  WHERE w.degree < (SELECT max_degree FROM radio_seed)
    AND instr(w.path, ',' || l.dst || ',') = 0
),
best AS (
  SELECT artist_id, MIN(degree) AS degree FROM walk GROUP BY artist_id
)
SELECT ar.artist_id, ar.name, b.degree,
       (SELECT COUNT(*)
        FROM links l
        JOIN best p ON p.artist_id = l.src
        WHERE l.dst = b.artist_id AND p.degree = b.degree - 1) AS bridges
FROM best b
JOIN artists ar ON ar.artist_id = b.artist_id
WHERE b.degree > 0
ORDER BY b.degree, bridges DESC, ar.artist_id;
