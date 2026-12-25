SELECT house,
       SUM(CASE WHEN position = 1 THEN 1 ELSE 0 END) AS gold,
       SUM(CASE WHEN position = 2 THEN 1 ELSE 0 END) AS silver,
       SUM(CASE WHEN position = 3 THEN 1 ELSE 0 END) AS bronze
FROM finishes
WHERE position <= 3
GROUP BY house
ORDER BY gold DESC, silver DESC, bronze DESC, house;
