SELECT house, COUNT(DISTINCT student_name) AS medal_events, COUNT(*) AS medals
FROM results
WHERE position <= 3
GROUP BY house
HAVING COUNT(DISTINCT student_name) >= 3
ORDER BY medal_events DESC, house;
