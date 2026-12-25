WITH tagged AS (
  SELECT film, COALESCE(tickets, 0) AS n,
         CAST(julianday(show_date) + 1.5 AS INTEGER) % 7 IN (0, 6) AS is_weekend
  FROM screenings
)
SELECT film,
       SUM(n * is_weekend) AS weekend_tickets,
       SUM(n * (1 - is_weekend)) AS weekday_tickets
FROM tagged
GROUP BY film
ORDER BY weekend_tickets DESC, film;
