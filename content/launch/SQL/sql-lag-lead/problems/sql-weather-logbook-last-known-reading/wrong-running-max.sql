SELECT station, day,
       MAX(temp) OVER w AS filled_temp,
       MAX(CASE WHEN temp IS NOT NULL THEN day END) OVER w AS taken_on
FROM logbook
WINDOW w AS (PARTITION BY station ORDER BY day)
ORDER BY station, day;
