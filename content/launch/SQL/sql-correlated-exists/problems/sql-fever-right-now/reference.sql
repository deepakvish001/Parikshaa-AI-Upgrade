SELECT a.admission_id, a.patient_name, a.bed, r.temp_c, r.taken_at
FROM admissions AS a
JOIN readings AS r ON r.admission_id = a.admission_id
WHERE a.discharged_on IS NULL
  AND r.reading_id = (SELECT x.reading_id FROM readings AS x
                      WHERE x.admission_id = a.admission_id AND x.temp_c IS NOT NULL
                      ORDER BY x.taken_at DESC, x.reading_id DESC
                      LIMIT 1)
  AND r.temp_c >= 38.0
ORDER BY r.temp_c DESC, a.admission_id;
