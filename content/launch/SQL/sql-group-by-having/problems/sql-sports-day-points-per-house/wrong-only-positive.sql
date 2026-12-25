SELECT house, COUNT(*) AS entries, COALESCE(SUM(points), 0) AS total_points
FROM results
WHERE points > 0
GROUP BY house
ORDER BY total_points DESC, house;
