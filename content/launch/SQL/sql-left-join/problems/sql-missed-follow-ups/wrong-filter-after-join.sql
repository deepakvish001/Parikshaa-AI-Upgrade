SELECT DISTINCT d.discharge_id, d.patient_name,
       date(d.discharged_on, '+14 days') AS due_by
FROM discharges AS d
LEFT JOIN follow_ups AS f ON f.discharge_id = d.discharge_id
WHERE f.visit_id IS NULL
   OR f.attended IS NOT 1
   OR f.visit_date <= d.discharged_on
   OR f.visit_date > date(d.discharged_on, '+14 days')
ORDER BY due_by, d.discharge_id;
