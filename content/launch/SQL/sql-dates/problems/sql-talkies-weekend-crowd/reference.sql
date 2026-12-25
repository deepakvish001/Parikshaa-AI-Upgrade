SELECT film,
       SUM(CASE WHEN strftime('%w', show_date) IN ('0', '6') THEN COALESCE(tickets, 0) ELSE 0 END) AS weekend_tickets,
       SUM(CASE WHEN strftime('%w', show_date) IN ('0', '6') THEN 0 ELSE COALESCE(tickets, 0) END) AS weekday_tickets
FROM screenings
GROUP BY film
ORDER BY weekend_tickets DESC, film;
