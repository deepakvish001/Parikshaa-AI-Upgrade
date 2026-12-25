SELECT d.discharge_id, d.patient_name,
       date(d.discharged_on, '+14 days') AS due_by
FROM discharges AS d
WHERE NOT EXISTS (
  SELECT 1
  FROM follow_ups AS f
  WHERE f.discharge_id = d.discharge_id
    AND f.attended = 1
    AND julianday(f.visit_date) - julianday(d.discharged_on) BETWEEN 1 AND 14
)
ORDER BY due_by, d.discharge_id;
