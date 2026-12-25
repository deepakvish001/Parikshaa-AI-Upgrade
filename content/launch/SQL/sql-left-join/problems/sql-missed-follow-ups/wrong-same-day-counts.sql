SELECT d.discharge_id, d.patient_name,
       date(d.discharged_on, '+14 days') AS due_by
FROM discharges AS d
LEFT JOIN follow_ups AS f
  ON f.discharge_id = d.discharge_id
 AND f.attended = 1
 AND f.visit_date >= d.discharged_on
 AND f.visit_date <= date(d.discharged_on, '+14 days')
WHERE f.visit_id IS NULL
ORDER BY due_by, d.discharge_id;
