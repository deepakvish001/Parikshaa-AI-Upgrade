SELECT COALESCE(NULLIF(UPPER(TRIM(branch_code)), ''), 'UNKNOWN') AS code, COUNT(*) AS slips, SUM(amount) AS total
FROM slips GROUP BY branch_code ORDER BY code;
