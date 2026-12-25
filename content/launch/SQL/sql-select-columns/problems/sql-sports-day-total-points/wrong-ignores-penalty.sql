SELECT student, sprint + jump + MAX(relay, 0) AS total_points
FROM results;
