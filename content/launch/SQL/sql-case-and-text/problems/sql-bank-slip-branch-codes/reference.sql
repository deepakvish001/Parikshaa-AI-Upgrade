SELECT COALESCE(NULLIF(UPPER(TRIM(branch_code)), ''), 'UNKNOWN') AS code,
       COUNT(*) AS slips,
       SUM(amount) AS total
FROM slips
GROUP BY COALESCE(NULLIF(UPPER(TRIM(branch_code)), ''), 'UNKNOWN')
ORDER BY code;
