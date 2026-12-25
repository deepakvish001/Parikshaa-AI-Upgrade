WITH busy AS (
  SELECT DISTINCT bed_id
  FROM stays
  WHERE discharged_on IS NULL
),
ward_beds AS (
  SELECT b.ward_id, COUNT(*) AS total_beds, COUNT(u.bed_id) AS occupied
  FROM beds AS b
  LEFT JOIN busy AS u ON u.bed_id = b.bed_id
  GROUP BY b.ward_id
)
SELECT w.ward_id, w.ward_name,
       COALESCE(x.total_beds, 0) AS total_beds,
       COALESCE(x.occupied, 0) AS occupied,
       COALESCE(x.total_beds - x.occupied, 0) AS free_beds
FROM wards AS w
LEFT JOIN ward_beds AS x ON x.ward_id = w.ward_id
ORDER BY free_beds DESC, w.ward_id;
