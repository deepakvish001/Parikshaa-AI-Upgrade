WITH used AS (
  SELECT s.sub_id, s.name, s.plan_id, COALESCE(SUM(u.mb), 0) AS used_mb, COALESCE(SUM((u.mb + 1023) / 1024), 0) AS used_gb
  FROM subscribers AS s
  LEFT JOIN usage_log AS u
    ON u.sub_id = s.sub_id
   AND u.used_at >= '2026-11-01' AND u.used_at < '2026-12-01'
  GROUP BY s.sub_id, s.name, s.plan_id
),
extra AS (
  SELECT used.sub_id, used.name, used.used_mb,
         MAX(used.used_gb - p.included_gb, 0) AS extra_gb,
         p.monthly_fee, p.slab_gb, p.low_rate, p.high_rate
  FROM used
  JOIN plans AS p ON p.plan_id = used.plan_id
),
priced AS (
  SELECT *, MIN(extra_gb, slab_gb) * low_rate + MAX(extra_gb - slab_gb, 0) * high_rate AS overage
  FROM extra
)
SELECT sub_id, name, used_mb, extra_gb, overage, monthly_fee + overage AS bill
FROM priced
ORDER BY sub_id;
