SELECT house,
       COUNT(CASE WHEN position = 1 THEN 1 END) AS gold,
       COUNT(CASE WHEN position = 2 THEN 1 END) AS silver,
       COUNT(CASE WHEN position = 3 THEN 1 END) AS bronze
FROM finishes
GROUP BY house
ORDER BY gold DESC, silver DESC, bronze DESC, house;
