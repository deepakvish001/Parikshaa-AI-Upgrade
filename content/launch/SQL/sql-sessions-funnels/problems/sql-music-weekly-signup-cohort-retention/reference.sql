WITH l AS (
  SELECT listener_id,
         date(signed_up_on, '-' || ((CAST(strftime('%w', signed_up_on) AS INTEGER) + 6) % 7) || ' days') AS cohort_week
  FROM listeners
  WHERE signed_up_on IS NOT NULL
)
SELECT l.cohort_week,
       COUNT(DISTINCT l.listener_id) AS signups,
       COUNT(DISTINCT CASE WHEN p.played_on < date(l.cohort_week, '+14 days') THEN p.listener_id END) AS week1_active,
       COUNT(DISTINCT CASE WHEN p.played_on >= date(l.cohort_week, '+14 days')
                            AND p.played_on < date(l.cohort_week, '+21 days') THEN p.listener_id END) AS week2_active,
       COUNT(DISTINCT CASE WHEN p.played_on >= date(l.cohort_week, '+21 days') THEN p.listener_id END) AS week3_active
FROM l
LEFT JOIN plays p
  ON p.listener_id = l.listener_id
 AND p.played_on >= date(l.cohort_week, '+7 days')
 AND p.played_on < date(l.cohort_week, '+28 days')
GROUP BY l.cohort_week
ORDER BY l.cohort_week;
