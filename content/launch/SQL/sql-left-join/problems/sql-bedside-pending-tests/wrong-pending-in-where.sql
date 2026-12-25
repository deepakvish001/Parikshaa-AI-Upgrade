SELECT p.bed_no, p.name, COALESCE(t.test_name, 'none') AS pending_test
FROM inpatients AS p
LEFT JOIN lab_tests AS t
  ON t.patient_id = p.patient_id
WHERE t.result_on IS NULL AND p.ward = 'ICU' AND p.discharged_on IS NULL
ORDER BY p.bed_no, t.ordered_on, t.test_id;
