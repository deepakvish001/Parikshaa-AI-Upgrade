WITH f AS (
  SELECT user_id, restaurant, date(event_at) AS day, event_type, event_at,
         MIN(CASE WHEN event_type = 'view' THEN event_at END)
           OVER (PARTITION BY user_id, restaurant, date(event_at)) AS view_at
  FROM events
  WHERE user_id IS NOT NULL
),
g AS (
  SELECT f.*,
         MIN(CASE WHEN event_type = 'cart' AND event_at > view_at THEN event_at END)
           OVER (PARTITION BY user_id, restaurant, day) AS cart_at
  FROM f
),
u AS (
  SELECT user_id, restaurant, day,
         MAX(cart_at IS NOT NULL) AS has_cart,
         MAX(CASE WHEN event_type = 'pay' AND event_at > cart_at THEN 1 ELSE 0 END) AS has_pay
  FROM g
  WHERE view_at IS NOT NULL
  GROUP BY user_id, restaurant, day
)
SELECT day, restaurant, COUNT(*) AS viewers, SUM(has_cart) AS carted, SUM(has_pay) AS paid
FROM u
GROUP BY day, restaurant
ORDER BY day, restaurant;
