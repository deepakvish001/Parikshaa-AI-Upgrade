SELECT house,
       COUNT(result_id) AS entries,
       CAST(TOTAL(points) AS INTEGER) AS total_points
FROM results
GROUP BY house
ORDER BY total_points DESC, house;
