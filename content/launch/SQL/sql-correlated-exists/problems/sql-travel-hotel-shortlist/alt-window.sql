WITH scored AS (
  SELECT city, hotel_id, price, rating,
         COALESCE(rating, 0) AS score
  FROM hotels
),
best AS (
  SELECT *,
         MAX(score) OVER (PARTITION BY city, price) AS best_here,
         MAX(score) OVER (PARTITION BY city ORDER BY price
                          RANGE BETWEEN UNBOUNDED PRECEDING AND 1 PRECEDING) AS best_cheaper
  FROM scored
)
SELECT city, hotel_id, price, rating
FROM best
WHERE score = best_here
  AND (best_cheaper IS NULL OR score > best_cheaper)
ORDER BY city, price, hotel_id;
