WITH bad AS (
  SELECT r.tower_id, r.day, SUM(r.calls) AS calls, SUM(r.dropped) AS dropped
  FROM readings r
  JOIN towers t ON t.tower_id = r.tower_id
  WHERE r.dropped IS NOT NULL
  GROUP BY r.tower_id, r.day
  HAVING 100 * SUM(r.dropped) > MAX(t.drop_limit_pct) * SUM(r.calls)
),
flagged AS (
  SELECT *, CASE WHEN LAG(day) OVER w = date(day, '-1 day') THEN 0 ELSE 1 END AS is_start
  FROM bad
  WINDOW w AS (PARTITION BY tower_id ORDER BY day)
),
numbered AS (
  SELECT *, SUM(is_start) OVER (PARTITION BY tower_id ORDER BY day) AS run_no
  FROM flagged
)
SELECT tower_id, MIN(day) AS run_start, MAX(day) AS run_end, COUNT(*) AS run_days,
       SUM(dropped) AS dropped_calls, SUM(calls) AS total_calls
FROM numbered
GROUP BY tower_id, run_no
HAVING COUNT(*) >= 3
ORDER BY tower_id, run_start;
