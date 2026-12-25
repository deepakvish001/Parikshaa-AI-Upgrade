SELECT DISTINCT s.stay_id, s.patient_id, s.patient_name, s.admitted_on
FROM stays AS s
JOIN stays AS p
  ON p.patient_id = s.patient_id AND p.stay_id <> s.stay_id
WHERE julianday(s.admitted_on) - julianday(p.discharged_on) BETWEEN 0 AND 30
ORDER BY s.admitted_on, s.stay_id;
