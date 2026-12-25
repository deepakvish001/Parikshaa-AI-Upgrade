WITH ends AS (
  SELECT film, MIN(set_on) AS first_on, MAX(set_on) AS last_on
  FROM price_log
  GROUP BY film
)
SELECT e.film, a.price AS launch_price, b.price AS current_price
FROM ends AS e
JOIN price_log AS a ON a.film = e.film AND a.set_on = e.first_on
JOIN price_log AS b ON b.film = e.film AND b.set_on = e.last_on
ORDER BY e.film;
