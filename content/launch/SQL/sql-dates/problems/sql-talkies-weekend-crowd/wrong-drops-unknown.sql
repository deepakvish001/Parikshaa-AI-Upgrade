SELECT film,
       SUM(CASE WHEN strftime('%w', show_date) IN ('0', '6') THEN tickets ELSE 0 END) AS weekend_tickets,
       SUM(CASE WHEN strftime('%w', show_date) IN ('0', '6') THEN 0 ELSE tickets END) AS weekday_tickets
FROM screenings
WHERE tickets IS NOT NULL
GROUP BY film
ORDER BY weekend_tickets DESC, film;
