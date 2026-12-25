WITH placed AS (
  SELECT cinema, show_id, film, tickets,
         DENSE_RANK() OVER (PARTITION BY cinema ORDER BY tickets DESC) AS place
  FROM shows
  WHERE tickets IS NOT NULL
)
SELECT cinema, place, show_id, film, tickets
FROM placed
WHERE place <= 3
ORDER BY cinema, place, show_id;
