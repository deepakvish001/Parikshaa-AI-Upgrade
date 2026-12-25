SELECT DISTINCT
  days_eaten * day_rate AS food_charge,
  days_eaten * day_rate + 150 AS total,
  ROUND((days_eaten * day_rate + 150) / 3.0, 2) AS instalment
FROM mess_bills;
