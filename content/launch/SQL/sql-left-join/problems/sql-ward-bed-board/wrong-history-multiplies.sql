SELECT w.ward_id, w.ward_name,
       COUNT(b.bed_id) AS total_beds,
       SUM(s.stay_id IS NOT NULL AND s.discharged_on IS NULL) AS occupied,
       COUNT(b.bed_id) - SUM(s.stay_id IS NOT NULL AND s.discharged_on IS NULL) AS free_beds
FROM wards AS w
LEFT JOIN beds AS b ON b.ward_id = w.ward_id
LEFT JOIN stays AS s ON s.bed_id = b.bed_id
GROUP BY w.ward_id, w.ward_name
ORDER BY free_beds DESC, w.ward_id;
