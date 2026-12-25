SELECT film, MIN(price) AS launch_price, MAX(price) AS current_price
FROM price_log
GROUP BY film
ORDER BY film;
