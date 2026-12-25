SELECT DISTINCT film,
       FIRST_VALUE(price) OVER w AS launch_price,
       LAST_VALUE(price) OVER w AS current_price
FROM price_log
WHERE price IS NOT NULL
WINDOW w AS (PARTITION BY film ORDER BY set_on
             ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)
ORDER BY film;
