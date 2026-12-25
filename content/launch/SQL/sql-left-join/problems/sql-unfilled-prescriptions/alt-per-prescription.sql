WITH status AS (
  SELECT p.rx_id, p.doctor_id,
         NOT EXISTS (
           SELECT 1 FROM dispensings AS g
           WHERE g.rx_id = p.rx_id AND g.returned = 0
         ) AS missed
  FROM prescriptions AS p
)
SELECT d.doctor_id, d.name,
       COUNT(s.rx_id) AS written,
       COALESCE(SUM(s.missed), 0) AS not_given
FROM doctors AS d
LEFT JOIN status AS s ON s.doctor_id = d.doctor_id
GROUP BY d.doctor_id, d.name
ORDER BY not_given DESC, d.doctor_id;
