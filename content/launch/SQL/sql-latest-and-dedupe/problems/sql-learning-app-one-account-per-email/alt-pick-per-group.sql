WITH clean AS (
  SELECT LOWER(TRIM(email)) AS email, signup_id, full_name, is_verified, created_at
  FROM signups
  WHERE TRIM(email) <> ''
),
groups AS (
  SELECT email, COUNT(*) AS copies
  FROM clean
  GROUP BY email
)
SELECT g.email, c.signup_id, c.full_name, g.copies
FROM groups AS g
JOIN clean AS c ON c.signup_id = (
  SELECT d.signup_id
  FROM clean AS d
  WHERE d.email = g.email
  ORDER BY (d.is_verified IS 1) DESC, d.created_at, d.signup_id
  LIMIT 1
)
ORDER BY g.email;
