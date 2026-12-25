WITH ranked AS (
  SELECT admission_id, temp_c, taken_at,
         ROW_NUMBER() OVER (PARTITION BY admission_id ORDER BY taken_at DESC, reading_id DESC) AS rn
  FROM readings
  WHERE temp_c IS NOT NULL
)
SELECT a.admission_id, a.patient_name, a.bed, r.temp_c, r.taken_at
FROM admissions AS a
JOIN ranked AS r ON r.admission_id = a.admission_id AND r.rn = 1
WHERE a.discharged_on IS NULL AND r.temp_c >= 38.0
ORDER BY r.temp_c DESC, a.admission_id;
