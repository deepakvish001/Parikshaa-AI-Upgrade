SELECT COUNT(*) AS rooms,
       COUNT(*) - COUNT(units) AS not_read,
       ROUND(SUM(units) * 1.0 / COUNT(units), 2) AS avg_units
FROM readings;
