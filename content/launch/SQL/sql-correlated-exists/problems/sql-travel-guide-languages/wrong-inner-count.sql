SELECT n.tour_id, s.guide_id
FROM tour_needs n
JOIN guide_skills s ON s.language = n.language AND s.level >= n.min_level
GROUP BY n.tour_id, s.guide_id
HAVING COUNT(DISTINCT n.language) = (SELECT COUNT(DISTINCT language) FROM tour_needs x WHERE x.tour_id = n.tour_id)
ORDER BY n.tour_id, s.guide_id;
