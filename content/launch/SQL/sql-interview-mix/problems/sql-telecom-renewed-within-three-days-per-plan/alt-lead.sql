WITH nxt AS (
  SELECT sub_id, plan, expires_on,
         LEAD(recharged_on) OVER (PARTITION BY sub_id ORDER BY recharged_on) AS next_on
  FROM recharges
),
per_sub AS (
  SELECT plan, sub_id,
         SUM(CASE WHEN next_on IS NULL OR julianday(next_on) - julianday(expires_on) > 3 THEN 1 ELSE 0 END) AS misses
  FROM nxt
  WHERE julianday('2026-06-30') - julianday(expires_on) >= 3
  GROUP BY plan, sub_id
)
SELECT plan,
       COUNT(*) AS subscribers,
       COUNT(CASE WHEN misses = 0 THEN 1 END) AS always_renewed,
       ROUND(100.0 * COUNT(CASE WHEN misses = 0 THEN 1 END) / COUNT(*), 1) AS share_pct
FROM per_sub
GROUP BY plan
ORDER BY plan;
