WITH l AS (
  SELECT listener_id, signed_up_on,
         date(signed_up_on, '-' || ((CAST(strftime('%w', signed_up_on) AS INTEGER) + 6) % 7) || ' days') AS cohort_week
  FROM listeners
  WHERE signed_up_on IS NOT NULL
)
SELECT l.cohort_week, COUNT(DISTINCT l.listener_id) AS signups,
       COUNT(DISTINCT CASE WHEN strftime('%W', p.played_on) - strftime('%W', l.signed_up_on) = 1 THEN p.listener_id END) AS week1_active,
       COUNT(DISTINCT CASE WHEN strftime('%W', p.played_on) - strftime('%W', l.signed_up_on) = 2 THEN p.listener_id END) AS week2_active,
       COUNT(DISTINCT CASE WHEN strftime('%W', p.played_on) - strftime('%W', l.signed_up_on) = 3 THEN p.listener_id END) AS week3_active
FROM l
LEFT JOIN plays p ON p.listener_id = l.listener_id
GROUP BY l.cohort_week
ORDER BY l.cohort_week;
