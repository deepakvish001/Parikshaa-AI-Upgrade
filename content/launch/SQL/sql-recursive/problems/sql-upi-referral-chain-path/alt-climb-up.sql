WITH RECURSIVE
link AS (
  SELECT u.user_id, u.name, r.user_id AS parent_id
  FROM users AS u
  LEFT JOIN users AS r ON r.user_id = u.referred_by AND r.user_id <> u.user_id
),
climb(user_id, top_id, parent_id, steps, path) AS (
  SELECT user_id, user_id, parent_id, 0, name FROM link
  UNION ALL
  SELECT c.user_id, l.user_id, l.parent_id, c.steps + 1, l.name || ' > ' || c.path
  FROM climb AS c
  JOIN link AS l ON l.user_id = c.parent_id
)
SELECT user_id, top_id AS root_id, steps AS depth, path
FROM climb
WHERE parent_id IS NULL
ORDER BY depth, user_id;
