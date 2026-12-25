WITH link AS (
  SELECT u.user_id, u.name, r.user_id AS parent_id
  FROM users AS u
  LEFT JOIN users AS r ON r.user_id = u.referred_by AND r.user_id <> u.user_id
)
SELECT a.user_id,
       COALESCE(d.user_id, c.user_id, b.user_id, a.user_id) AS root_id,
       (b.user_id IS NOT NULL) + (c.user_id IS NOT NULL) + (d.user_id IS NOT NULL) AS depth,
       COALESCE(d.name || ' > ', '') || COALESCE(c.name || ' > ', '') || COALESCE(b.name || ' > ', '') || a.name AS path
FROM link AS a
LEFT JOIN link AS b ON b.user_id = a.parent_id
LEFT JOIN link AS c ON c.user_id = b.parent_id
LEFT JOIN link AS d ON d.user_id = c.parent_id
ORDER BY depth, a.user_id;
