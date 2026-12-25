WITH marked AS (
  SELECT station, day, temp,
         COUNT(temp) OVER (PARTITION BY station ORDER BY day) AS run
  FROM logbook
)
SELECT station, day,
       FIRST_VALUE(temp) OVER w AS filled_temp,
       CASE WHEN run > 0 THEN FIRST_VALUE(day) OVER w END AS taken_on
FROM marked
WINDOW w AS (PARTITION BY station, run ORDER BY day)
ORDER BY station, day;
