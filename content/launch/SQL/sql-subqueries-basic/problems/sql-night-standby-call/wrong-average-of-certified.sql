SELECT nurse_id, name, hours_this_week
FROM nurses
WHERE nurse_id IN (SELECT nurse_id FROM certificates
                   WHERE course = 'ACLS' AND valid_till >= '2026-12-31')
  AND nurse_id NOT IN (SELECT nurse_id FROM leaves
                       WHERE leave_date = '2026-12-31' AND status = 'approved'
                         AND nurse_id IS NOT NULL)
  AND hours_this_week < (SELECT AVG(hours_this_week) FROM nurses
                         WHERE nurse_id IN (SELECT nurse_id FROM certificates
                                            WHERE course = 'ACLS' AND valid_till >= '2026-12-31'))
ORDER BY hours_this_week, nurse_id;
