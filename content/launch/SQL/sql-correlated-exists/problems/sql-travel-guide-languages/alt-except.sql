SELECT t.tour_id, g.guide_id
FROM tours t CROSS JOIN guides g
EXCEPT
SELECT n.tour_id, g.guide_id
FROM tour_needs n CROSS JOIN guides g
LEFT JOIN guide_skills s
  ON s.guide_id = g.guide_id AND s.language = n.language AND s.level >= n.min_level
WHERE s.guide_id IS NULL
ORDER BY 1, 2;
