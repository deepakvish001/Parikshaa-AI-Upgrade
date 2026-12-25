SELECT s.stay_id, s.patient_id, s.patient_name, s.admitted_on
FROM stays AS s
WHERE EXISTS (SELECT 1 FROM stays AS p
              WHERE p.patient_name = s.patient_name
                AND p.stay_id <> s.stay_id
                AND p.discharged_on <= s.admitted_on
                AND p.discharged_on >= date(s.admitted_on, '-30 days'))
ORDER BY s.admitted_on, s.stay_id;
