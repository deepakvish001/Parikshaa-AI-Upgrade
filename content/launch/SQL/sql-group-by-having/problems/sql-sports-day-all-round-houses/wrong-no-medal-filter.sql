SELECT house, COUNT(DISTINCT event) AS medal_events, COUNT(*) AS medals
FROM results

GROUP BY house
HAVING COUNT(DISTINCT event) >= 3
ORDER BY medal_events DESC, house;
