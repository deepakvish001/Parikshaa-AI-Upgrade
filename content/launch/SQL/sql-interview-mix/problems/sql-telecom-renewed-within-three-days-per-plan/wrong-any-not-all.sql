WITH judged AS (
  SELECT r.sub_id, r.plan,
         EXISTS (SELECT 1 FROM recharges n
                 WHERE n.sub_id = r.sub_id
                   AND n.recharged_on > r.recharged_on
                   AND n.recharged_on <= date(r.expires_on, '+3 days')) AS on_time
  FROM recharges r
  WHERE date(r.expires_on, '+3 days') <= '2026-06-30'
),
per_sub AS (
  SELECT plan, sub_id, MAX(on_time) AS always_on_time
  FROM judged
  GROUP BY plan, sub_id
)
SELECT plan,
       COUNT(*) AS subscribers,
       SUM(always_on_time) AS always_renewed,
       ROUND(100.0 * SUM(always_on_time) / COUNT(*), 1) AS share_pct
FROM per_sub
GROUP BY plan
ORDER BY plan;
