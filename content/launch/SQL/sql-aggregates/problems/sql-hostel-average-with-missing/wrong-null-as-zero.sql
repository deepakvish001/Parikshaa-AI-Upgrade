SELECT COUNT(*) AS rooms,
       COUNT(*) - COUNT(units) AS not_read,
       ROUND(AVG(COALESCE(units, 0)), 2) AS avg_units
FROM readings;
