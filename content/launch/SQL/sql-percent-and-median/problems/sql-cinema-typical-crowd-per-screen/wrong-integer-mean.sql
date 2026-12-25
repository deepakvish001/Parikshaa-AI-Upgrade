WITH ranked AS (
  SELECT screen_id, seats_sold,
         ROW_NUMBER() OVER (PARTITION BY screen_id ORDER BY seats_sold) AS pos,
         COUNT(*) OVER (PARTITION BY screen_id) AS n
  FROM shows
  WHERE seats_sold IS NOT NULL
)
SELECT s.screen,
       COALESCE(MAX(r.n), 0) AS shows_counted,
       ROUND(SUM(r.seats_sold) / COUNT(r.seats_sold), 1) AS median_seats
FROM screens AS s
LEFT JOIN ranked AS r
  ON r.screen_id = s.screen_id AND r.pos IN ((r.n + 1) / 2, (r.n + 2) / 2)
GROUP BY s.screen_id
ORDER BY s.screen;
