SELECT i.player, i.match_no, i.played_on, i.runs,
       MAX(i.runs, COALESCE(MAX(p.runs), 0)) AS best_so_far,
       CASE WHEN COUNT(p.runs) = 0 OR i.runs > MAX(p.runs) THEN 'yes' ELSE 'no' END AS new_best
FROM innings AS i
LEFT JOIN innings AS p
  ON p.player = i.player
 AND p.runs IS NOT NULL
 AND (p.played_on, p.match_no) < (i.played_on, i.match_no)
WHERE i.runs IS NOT NULL
GROUP BY i.player, i.match_no, i.played_on, i.runs
ORDER BY i.player, i.played_on, i.match_no;
