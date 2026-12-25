SELECT station, day,
       COALESCE(temp, LAG(temp) OVER w) AS filled_temp,
       CASE WHEN temp IS NOT NULL THEN day
            WHEN LAG(temp) OVER w IS NOT NULL THEN LAG(day) OVER w END AS taken_on
FROM logbook
WINDOW w AS (PARTITION BY station ORDER BY day)
ORDER BY station, day;
