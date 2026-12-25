SELECT t.tour_id, g.guide_id
FROM tours t CROSS JOIN guides g
WHERE NOT EXISTS (SELECT 1 FROM tour_needs n WHERE n.tour_id = t.tour_id)
   OR EXISTS (SELECT 1 FROM tour_needs n
              JOIN guide_skills s ON s.language = n.language AND s.level >= n.min_level
              WHERE n.tour_id = t.tour_id AND s.guide_id = g.guide_id)
ORDER BY t.tour_id, g.guide_id;
