WITH here AS (
  SELECT patient_id, name, bed_no
  FROM inpatients
  WHERE ward = 'ICU' AND discharged_on IS NULL
),
pending AS (
  SELECT test_id, patient_id, test_name, ordered_on
  FROM lab_tests
  WHERE result_on IS NULL
)
SELECT h.bed_no, h.name, COALESCE(x.test_name, 'none') AS pending_test
FROM here AS h
LEFT JOIN pending AS x ON x.patient_id = h.patient_id
ORDER BY h.bed_no, x.ordered_on, x.test_id;
