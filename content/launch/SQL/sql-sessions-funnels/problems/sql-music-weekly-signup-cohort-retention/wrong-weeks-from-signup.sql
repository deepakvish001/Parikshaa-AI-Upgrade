SELECT date(l.signed_up_on, '-' || ((CAST(strftime('%w', l.signed_up_on) AS INTEGER) + 6) % 7) || ' days') AS cohort_week,
       COUNT(DISTINCT l.listener_id) AS signups,
       COUNT(DISTINCT CASE WHEN julianday(p.played_on) - julianday(l.signed_up_on) BETWEEN 7 AND 13 THEN p.listener_id END) AS week1_active,
       COUNT(DISTINCT CASE WHEN julianday(p.played_on) - julianday(l.signed_up_on) BETWEEN 14 AND 20 THEN p.listener_id END) AS week2_active,
       COUNT(DISTINCT CASE WHEN julianday(p.played_on) - julianday(l.signed_up_on) BETWEEN 21 AND 27 THEN p.listener_id END) AS week3_active
FROM listeners l
LEFT JOIN plays p ON p.listener_id = l.listener_id
WHERE l.signed_up_on IS NOT NULL
GROUP BY cohort_week
ORDER BY cohort_week;
