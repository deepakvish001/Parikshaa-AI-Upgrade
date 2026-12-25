WITH seen AS (
  SELECT film,
         FIRST_VALUE(price) OVER w AS launch_price,
         LAST_VALUE(price) OVER w AS current_price
  FROM price_log
  WINDOW w AS (PARTITION BY film ORDER BY set_on)
)
SELECT film, MAX(launch_price) AS launch_price, MAX(current_price) AS current_price
FROM seen
GROUP BY film
ORDER BY film;
