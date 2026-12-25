WITH u AS (
  SELECT user_id, restaurant, date(event_at) AS day,
         MIN(CASE WHEN event_type = 'view' THEN event_at END) AS v,
         MIN(CASE WHEN event_type = 'cart' THEN event_at END) AS c,
         MIN(CASE WHEN event_type = 'pay' THEN event_at END) AS p
  FROM events
  WHERE user_id IS NOT NULL
  GROUP BY user_id, restaurant, date(event_at)
)
SELECT day, restaurant, COUNT(*) AS viewers,
       SUM(CASE WHEN c > v THEN 1 ELSE 0 END) AS carted,
       SUM(CASE WHEN c > v AND p > c THEN 1 ELSE 0 END) AS paid
FROM u
WHERE v IS NOT NULL
GROUP BY day, restaurant
ORDER BY day, restaurant;
