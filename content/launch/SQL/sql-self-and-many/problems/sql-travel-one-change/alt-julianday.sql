WITH pairs AS (
  SELECT a.leg_id AS first_leg, b.leg_id AS second_leg,
         a.from_city, b.from_city AS via_city, b.to_city,
         CAST(ROUND((julianday(b.depart_at) - julianday(a.arrive_at)) * 1440) AS INTEGER) AS wait_minutes
  FROM legs a, legs b
  WHERE a.to_city = b.from_city
    AND a.from_city <> b.to_city
    AND b.depart_at >= strftime('%Y-%m-%d %H:%M', a.arrive_at, '+45 minutes')
    AND b.depart_at <= strftime('%Y-%m-%d %H:%M', a.arrive_at, '+240 minutes')
)
SELECT first_leg, second_leg, from_city, via_city, to_city, wait_minutes
FROM pairs
ORDER BY first_leg, second_leg;
