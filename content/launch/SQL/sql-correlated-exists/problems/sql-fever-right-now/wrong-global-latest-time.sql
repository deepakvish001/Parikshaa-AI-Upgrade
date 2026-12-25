SELECT a.admission_id, a.patient_name, a.bed, r.temp_c, r.taken_at
FROM admissions AS a
JOIN readings AS r ON r.admission_id = a.admission_id
WHERE a.discharged_on IS NULL
  AND r.reading_id = r.reading_id
  AND r.taken_at = (SELECT MAX(taken_at) FROM readings)
  AND r.temp_c >= 38.0
ORDER BY r.temp_c DESC, a.admission_id;
