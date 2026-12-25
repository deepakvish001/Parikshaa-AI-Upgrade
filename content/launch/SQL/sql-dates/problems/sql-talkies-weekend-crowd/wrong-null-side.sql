SELECT film,
       COALESCE(SUM(CASE WHEN strftime('%w', show_date) IN ('0', '6') THEN tickets END), 0) AS weekend_tickets,
       SUM(CASE WHEN strftime('%w', show_date) NOT IN ('0', '6') THEN tickets END) AS weekday_tickets
FROM screenings
GROUP BY film
ORDER BY weekend_tickets DESC, film;
