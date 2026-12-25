SELECT COUNT(*) AS rooms,
       COUNT(*) - COUNT(units) AS not_read,
       ROUND(AVG(units), 2) AS avg_units
FROM readings
WHERE units > 0;
