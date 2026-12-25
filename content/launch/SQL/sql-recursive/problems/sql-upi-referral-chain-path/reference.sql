WITH RECURSIVE chain(user_id, root_id, depth, path) AS (
  SELECT u.user_id, u.user_id, 0, u.name
  FROM users AS u
  WHERE u.referred_by IS NULL
     OR u.referred_by = u.user_id
     OR NOT EXISTS (SELECT 1 FROM users AS r WHERE r.user_id = u.referred_by)
  UNION ALL
  SELECT u.user_id, c.root_id, c.depth + 1, c.path || ' > ' || u.name
  FROM chain AS c
  JOIN users AS u
    ON u.referred_by = c.user_id
   AND u.user_id <> c.user_id
)
SELECT user_id, root_id, depth, path
FROM chain
ORDER BY depth, user_id;
