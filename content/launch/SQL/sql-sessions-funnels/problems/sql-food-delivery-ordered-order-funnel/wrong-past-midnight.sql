WITH v AS (
  SELECT user_id, restaurant, date(event_at) AS day, MIN(event_at) AS view_at
  FROM events
  WHERE event_type = 'view' AND user_id IS NOT NULL
  GROUP BY user_id, restaurant, date(event_at)
),
c AS (
  SELECT v.user_id, v.restaurant, v.day, MIN(e.event_at) AS cart_at
  FROM v
  LEFT JOIN events e
    ON e.user_id = v.user_id AND e.restaurant = v.restaurant AND e.event_type = 'cart'
   AND e.event_at > v.view_at
  GROUP BY v.user_id, v.restaurant, v.day
)
SELECT day, restaurant, COUNT(*) AS viewers, COUNT(cart_at) AS carted,
       SUM(CASE WHEN EXISTS (SELECT 1 FROM events e WHERE e.user_id = c.user_id AND e.restaurant = c.restaurant
                             AND e.event_type = 'pay' AND e.event_at > c.cart_at) THEN 1 ELSE 0 END) AS paid
FROM c
GROUP BY day, restaurant
ORDER BY day, restaurant;
