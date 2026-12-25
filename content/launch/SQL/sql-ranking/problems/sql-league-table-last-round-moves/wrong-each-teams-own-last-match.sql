WITH sides AS (
  SELECT round_no, team_a AS team, winner FROM results
  UNION ALL
  SELECT round_no, team_b, winner FROM results
),
latest AS (
  SELECT team, MAX(round_no) AS last_round FROM sides GROUP BY team
),
totals AS (
  SELECT t.team,
         SUM(CASE WHEN s.winner = t.team THEN 2
                  WHEN s.round_no IS NOT NULL AND s.winner IS NULL THEN 1
                  ELSE 0 END) AS points_now,
         SUM(CASE WHEN s.winner = t.team THEN 1 ELSE 0 END) AS wins_now,
         SUM(CASE WHEN s.round_no < l.last_round AND s.winner = t.team THEN 2
                  WHEN s.round_no < l.last_round AND s.winner IS NULL THEN 1
                  ELSE 0 END) AS points_before,
         SUM(CASE WHEN s.round_no < l.last_round AND s.winner = t.team THEN 1
                  ELSE 0 END) AS wins_before
  FROM teams AS t
  LEFT JOIN latest AS l ON l.team = t.team
  LEFT JOIN sides AS s ON s.team = t.team
  GROUP BY t.team
),
placed AS (
  SELECT team,
         RANK() OVER (ORDER BY points_before DESC, wins_before DESC) AS place_before,
         RANK() OVER (ORDER BY points_now DESC, wins_now DESC) AS place_now
  FROM totals
)
SELECT team, place_before, place_now, place_before - place_now AS places_gained
FROM placed
ORDER BY place_now, team;
