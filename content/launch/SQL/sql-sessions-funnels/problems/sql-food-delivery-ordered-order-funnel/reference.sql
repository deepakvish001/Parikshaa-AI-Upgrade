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
   AND e.event_at > v.view_at AND date(e.event_at) = v.day
  GROUP BY v.user_id, v.restaurant, v.day
),
p AS (
  SELECT c.user_id, c.restaurant, c.day, c.cart_at, COUNT(e.event_id) AS pays
  FROM c
  LEFT JOIN events e
    ON e.user_id = c.user_id AND e.restaurant = c.restaurant AND e.event_type = 'pay'
   AND e.event_at > c.cart_at AND date(e.event_at) = c.day
  GROUP BY c.user_id, c.restaurant, c.day, c.cart_at
)
SELECT day, restaurant, COUNT(*) AS viewers, COUNT(cart_at) AS carted,
       SUM(CASE WHEN pays > 0 THEN 1 ELSE 0 END) AS paid
FROM p
GROUP BY day, restaurant
ORDER BY day, restaurant;
