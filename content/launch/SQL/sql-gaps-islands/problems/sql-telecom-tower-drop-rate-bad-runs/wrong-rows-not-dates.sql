WITH daily AS (
  SELECT tower_id, day, SUM(calls) AS calls, SUM(dropped) AS dropped,
         ROW_NUMBER() OVER (PARTITION BY tower_id ORDER BY day) AS seq
  FROM readings
  WHERE dropped IS NOT NULL
  GROUP BY tower_id, day
),
bad AS (
  SELECT d.tower_id, d.day, d.calls, d.dropped,
         d.seq - ROW_NUMBER() OVER (PARTITION BY d.tower_id ORDER BY d.day) AS grp
  FROM daily d
  JOIN towers t ON t.tower_id = d.tower_id
  WHERE 100 * d.dropped > t.drop_limit_pct * d.calls
)
SELECT tower_id, MIN(day) AS run_start, MAX(day) AS run_end, COUNT(*) AS run_days,
       SUM(dropped) AS dropped_calls, SUM(calls) AS total_calls
FROM bad
GROUP BY tower_id, grp
HAVING COUNT(*) >= 3
ORDER BY tower_id, run_start;
