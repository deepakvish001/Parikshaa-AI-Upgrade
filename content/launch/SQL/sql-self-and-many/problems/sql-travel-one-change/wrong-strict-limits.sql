SELECT a.leg_id AS first_leg, b.leg_id AS second_leg,
       a.from_city, a.to_city AS via_city, b.to_city,
       (CAST(strftime('%s', b.depart_at) AS INTEGER)
        - CAST(strftime('%s', a.arrive_at) AS INTEGER)) / 60 AS wait_minutes
FROM legs a
JOIN legs b
  ON b.from_city = a.to_city AND b.to_city <> a.from_city
WHERE (CAST(strftime('%s', b.depart_at) AS INTEGER)
       - CAST(strftime('%s', a.arrive_at) AS INTEGER)) / 60 BETWEEN 46 AND 239
ORDER BY first_leg, second_leg;
