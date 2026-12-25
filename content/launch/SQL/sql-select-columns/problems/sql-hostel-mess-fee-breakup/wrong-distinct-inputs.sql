SELECT days_eaten * day_rate AS food_charge,
       days_eaten * day_rate + 150 AS total,
       ROUND((days_eaten * day_rate + 150) / 3.0, 2) AS instalment
FROM (SELECT DISTINCT days_eaten, day_rate FROM mess_bills) AS plans;
