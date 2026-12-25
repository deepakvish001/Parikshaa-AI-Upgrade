WITH we AS (SELECT film, TOTAL(tickets) AS n FROM screenings WHERE strftime('%w', show_date) IN ('0', '6') GROUP BY film),
     wd AS (SELECT film, TOTAL(tickets) AS n FROM screenings WHERE strftime('%w', show_date) NOT IN ('0', '6') GROUP BY film)
SELECT we.film, CAST(we.n AS INTEGER) AS weekend_tickets, CAST(wd.n AS INTEGER) AS weekday_tickets
FROM we JOIN wd ON wd.film = we.film
ORDER BY weekend_tickets DESC, we.film;
