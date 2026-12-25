SELECT a.leg_id AS first_leg, b.leg_id AS second_leg,
       a.from_city, a.to_city AS via_city, b.to_city,
       (strftime('%H', b.depart_at) * 60 + strftime('%M', b.depart_at))
       - (strftime('%H', a.arrive_at) * 60 + strftime('%M', a.arrive_at)) AS wait_minutes
FROM legs a
JOIN legs b
  ON b.from_city = a.to_city AND b.to_city <> a.from_city
WHERE wait_minutes BETWEEN 45 AND 240
ORDER BY first_leg, second_leg;
