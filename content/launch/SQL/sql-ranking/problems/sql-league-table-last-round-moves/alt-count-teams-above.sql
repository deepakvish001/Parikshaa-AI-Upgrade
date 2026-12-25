WITH cuts AS (
  SELECT 'before' AS cut, COALESCE(MAX(round_no), 0) - 1 AS upto FROM results
  UNION ALL
  SELECT 'now', COALESCE(MAX(round_no), 0) FROM results
),
standing AS MATERIALIZED (
  SELECT c.cut, t.team,
         (SELECT COUNT(*) FROM results AS r
          WHERE r.round_no <= c.upto AND r.winner = t.team) AS wins,
         (SELECT COUNT(*) FROM results AS r
          WHERE r.round_no <= c.upto AND r.winner IS NULL
            AND t.team IN (r.team_a, r.team_b)) AS shared
  FROM cuts AS c
  CROSS JOIN teams AS t
),
placed AS (
  SELECT s.cut, s.team,
         1 + (SELECT COUNT(*) FROM standing AS o
              WHERE o.cut = s.cut
                AND (2 * o.wins + o.shared > 2 * s.wins + s.shared
                     OR (2 * o.wins + o.shared = 2 * s.wins + s.shared AND o.wins > s.wins))) AS place
  FROM standing AS s
)
SELECT b.team, b.place AS place_before, n.place AS place_now, b.place - n.place AS places_gained
FROM placed AS b
JOIN placed AS n ON n.team = b.team AND n.cut = 'now'
WHERE b.cut = 'before'
ORDER BY n.place, b.team;
