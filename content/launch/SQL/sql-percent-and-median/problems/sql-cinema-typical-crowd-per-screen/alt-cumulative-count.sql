WITH counted AS (
  SELECT screen_id, seats_sold,
         COUNT(*) OVER (PARTITION BY screen_id ORDER BY seats_sold) AS at_most,
         COUNT(*) OVER (PARTITION BY screen_id) AS n
  FROM shows
  WHERE seats_sold IS NOT NULL
),
middle AS (
  SELECT screen_id, n,
         MIN(CASE WHEN 2 * at_most >= n THEN seats_sold END) AS low,
         MIN(CASE WHEN 2 * at_most > n THEN seats_sold END) AS high
  FROM counted
  GROUP BY screen_id, n
)
SELECT s.screen,
       COALESCE(m.n, 0) AS shows_counted,
       ROUND((m.low + m.high) / 2.0, 1) AS median_seats
FROM screens AS s
LEFT JOIN middle AS m ON m.screen_id = s.screen_id
ORDER BY s.screen;
