SELECT COALESCE(NULLIF(UPPER(LTRIM(branch_code)), ''), 'UNKNOWN') AS code, COUNT(*) AS slips, SUM(amount) AS total
FROM slips GROUP BY 1 ORDER BY 1;
