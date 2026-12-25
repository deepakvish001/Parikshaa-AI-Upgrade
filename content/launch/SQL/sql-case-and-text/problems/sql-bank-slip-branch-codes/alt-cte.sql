WITH cleaned AS (
  SELECT CASE
           WHEN branch_code IS NULL OR TRIM(branch_code) = '' THEN 'UNKNOWN'
           ELSE UPPER(TRIM(branch_code))
         END AS code,
         amount
  FROM slips
)
SELECT code, COUNT(*) AS slips, SUM(amount) AS total
FROM cleaned
GROUP BY code
ORDER BY code;
