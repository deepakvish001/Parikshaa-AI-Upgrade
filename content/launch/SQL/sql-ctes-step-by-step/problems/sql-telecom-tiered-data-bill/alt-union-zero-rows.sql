WITH sessions AS (
  SELECT sub_id, COALESCE(mb, 0) AS mb
  FROM usage_log
  WHERE substr(used_at, 1, 7) = '2026-11'
  UNION ALL
  SELECT sub_id, 0 FROM subscribers
),
totals AS (
  SELECT sub_id, SUM(mb) AS used_mb FROM sessions GROUP BY sub_id
),
extra AS (
  SELECT s.sub_id, s.name, t.used_mb, p.*,
         CASE WHEN t.used_mb > p.included_gb * 1024
              THEN (t.used_mb - p.included_gb * 1024 + 1023) / 1024
              ELSE 0 END AS extra_gb
  FROM totals AS t
  JOIN subscribers AS s ON s.sub_id = t.sub_id
  JOIN plans AS p ON p.plan_id = s.plan_id
),
priced AS (
  SELECT *, CASE WHEN extra_gb <= slab_gb THEN extra_gb * low_rate
                 ELSE slab_gb * low_rate + (extra_gb - slab_gb) * high_rate END AS overage
  FROM extra
)
SELECT sub_id, name, used_mb, extra_gb, overage, monthly_fee + overage AS bill
FROM priced
ORDER BY sub_id;
