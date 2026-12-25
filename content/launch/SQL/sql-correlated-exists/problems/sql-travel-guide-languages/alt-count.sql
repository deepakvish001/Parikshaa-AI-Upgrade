WITH checks AS (
  SELECT t.tour_id, g.guide_id, n.language,
         EXISTS (SELECT 1 FROM guide_skills s
                 WHERE s.guide_id = g.guide_id AND s.language = n.language
                   AND s.level >= n.min_level) AS ok
  FROM tours t
  CROSS JOIN guides g
  LEFT JOIN tour_needs n ON n.tour_id = t.tour_id
)
SELECT tour_id, guide_id
FROM checks
GROUP BY tour_id, guide_id
HAVING SUM(language IS NOT NULL AND ok = 0) = 0
ORDER BY tour_id, guide_id;
