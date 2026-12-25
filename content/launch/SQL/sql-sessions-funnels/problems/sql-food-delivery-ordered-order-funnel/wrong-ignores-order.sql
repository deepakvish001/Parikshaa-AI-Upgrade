SELECT date(event_at) AS day, restaurant,
       COUNT(DISTINCT CASE WHEN event_type = 'view' THEN user_id END) AS viewers,
       COUNT(DISTINCT CASE WHEN event_type = 'cart' THEN user_id END) AS carted,
       COUNT(DISTINCT CASE WHEN event_type = 'pay' THEN user_id END) AS paid
FROM events
WHERE user_id IS NOT NULL
GROUP BY date(event_at), restaurant
HAVING viewers > 0
ORDER BY day, restaurant;
