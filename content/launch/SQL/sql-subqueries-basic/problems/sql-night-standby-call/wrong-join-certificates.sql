SELECT n.nurse_id, n.name, n.hours_this_week
FROM nurses AS n
JOIN certificates AS c
  ON c.nurse_id = n.nurse_id AND c.course = 'ACLS' AND c.valid_till >= '2026-12-31'
WHERE n.nurse_id NOT IN (SELECT nurse_id FROM leaves
                         WHERE leave_date = '2026-12-31' AND status = 'approved'
                           AND nurse_id IS NOT NULL)
  AND n.hours_this_week < (SELECT AVG(hours_this_week) FROM nurses)
ORDER BY n.hours_this_week, n.nurse_id;
