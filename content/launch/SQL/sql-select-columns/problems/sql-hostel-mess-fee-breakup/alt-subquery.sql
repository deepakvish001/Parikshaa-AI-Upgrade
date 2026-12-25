SELECT food_charge,
       food_charge + 150 AS total,
       ROUND((food_charge + 150) / 3.0, 2) AS instalment
FROM (SELECT DISTINCT days_eaten * day_rate AS food_charge FROM mess_bills) AS slips;
