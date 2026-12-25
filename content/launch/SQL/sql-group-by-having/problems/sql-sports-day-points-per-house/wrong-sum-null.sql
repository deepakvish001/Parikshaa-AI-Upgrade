SELECT house, COUNT(*) AS entries, SUM(points) AS total_points
FROM results
GROUP BY house
ORDER BY total_points DESC, house;
