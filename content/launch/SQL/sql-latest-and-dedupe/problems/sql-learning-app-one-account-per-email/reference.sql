WITH clean AS (
  SELECT LOWER(TRIM(email)) AS email, signup_id, full_name,
         COALESCE(is_verified, 0) AS verified, created_at
  FROM signups
  WHERE TRIM(email) <> ''
),
ranked AS (
  SELECT email, signup_id, full_name,
         COUNT(*) OVER (PARTITION BY email) AS copies,
         ROW_NUMBER() OVER (PARTITION BY email ORDER BY verified DESC, created_at, signup_id) AS rn
  FROM clean
)
SELECT email, signup_id, full_name, copies
FROM ranked
WHERE rn = 1
ORDER BY email;
