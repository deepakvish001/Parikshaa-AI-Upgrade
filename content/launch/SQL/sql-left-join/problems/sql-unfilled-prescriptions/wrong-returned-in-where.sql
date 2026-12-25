SELECT d.doctor_id, d.name,
       COUNT(DISTINCT p.rx_id) AS written,
       COUNT(DISTINCT CASE WHEN g.dispense_id IS NULL THEN p.rx_id END) AS not_given
FROM doctors AS d
LEFT JOIN prescriptions AS p ON p.doctor_id = d.doctor_id
LEFT JOIN dispensings AS g
  ON g.rx_id = p.rx_id
WHERE g.returned = 0 OR g.dispense_id IS NULL
GROUP BY d.doctor_id, d.name
ORDER BY not_given DESC, d.doctor_id;
