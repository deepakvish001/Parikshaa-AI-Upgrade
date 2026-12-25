WITH team AS (SELECT AVG(hours_this_week) AS avg_hours FROM nurses)
SELECT n.nurse_id, n.name, n.hours_this_week
FROM nurses AS n
CROSS JOIN team AS t
WHERE n.hours_this_week < t.avg_hours
  AND EXISTS (SELECT 1 FROM certificates AS c
              WHERE c.nurse_id = n.nurse_id AND c.course = 'ACLS' AND c.valid_till >= '2026-12-31')
  AND NOT EXISTS (SELECT 1 FROM leaves AS l
                  WHERE l.nurse_id = n.nurse_id AND l.leave_date = '2026-12-31' AND l.status = 'approved')
ORDER BY n.hours_this_week, n.nurse_id;
