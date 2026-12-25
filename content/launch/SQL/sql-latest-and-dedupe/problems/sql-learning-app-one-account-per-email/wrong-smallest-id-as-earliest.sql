WITH ranked AS (
  SELECT LOWER(TRIM(email)) AS email, signup_id, full_name,
         COUNT(*) OVER (PARTITION BY LOWER(TRIM(email))) AS copies,
         ROW_NUMBER() OVER (PARTITION BY LOWER(TRIM(email)) ORDER BY COALESCE(is_verified, 0) DESC, signup_id) AS rn
  FROM signups
  WHERE TRIM(email) <> ''
)
SELECT email, signup_id, full_name, copies
FROM ranked
WHERE rn = 1
ORDER BY email;
