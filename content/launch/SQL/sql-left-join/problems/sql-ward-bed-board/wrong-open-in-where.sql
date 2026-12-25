SELECT w.ward_id, w.ward_name,
       COUNT(b.bed_id) AS total_beds,
       COUNT(s.stay_id) AS occupied,
       COUNT(b.bed_id) - COUNT(s.stay_id) AS free_beds
FROM wards AS w
LEFT JOIN beds AS b ON b.ward_id = w.ward_id
LEFT JOIN stays AS s
  ON s.bed_id = b.bed_id
WHERE s.discharged_on IS NULL
GROUP BY w.ward_id, w.ward_name
ORDER BY free_beds DESC, w.ward_id;
