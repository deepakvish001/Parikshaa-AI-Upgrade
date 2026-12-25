SELECT house, COUNT(*) AS medal_events, COUNT(*) AS medals
FROM results
WHERE position <= 3
GROUP BY house
HAVING COUNT(*) >= 3
ORDER BY medal_events DESC, house;
