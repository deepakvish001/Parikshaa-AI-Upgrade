WITH valid AS (
  SELECT * FROM outages WHERE ended_at IS NOT NULL
),
span_starts AS (
  SELECT DISTINCT a.tower_id, a.started_at
  FROM valid a
  WHERE NOT EXISTS (SELECT 1 FROM valid b
                    WHERE b.tower_id = a.tower_id AND b.started_at < a.started_at AND b.ended_at >= a.started_at)
),
span_ends AS (
  SELECT DISTINCT a.tower_id, a.ended_at
  FROM valid a
  WHERE NOT EXISTS (SELECT 1 FROM valid b
                    WHERE b.tower_id = a.tower_id AND b.started_at <= a.ended_at AND b.ended_at > a.ended_at)
),
spans AS (
  SELECT s.tower_id, s.started_at,
         (strftime('%s', MIN(e.ended_at)) - strftime('%s', s.started_at)) / 60 AS minutes
  FROM span_starts s
  JOIN span_ends e ON e.tower_id = s.tower_id AND e.ended_at > s.started_at
  GROUP BY s.tower_id, s.started_at
)
SELECT t.tower_id,
       COUNT(s.started_at) AS outage_spans,
       COALESCE(SUM(s.minutes), 0) AS down_minutes,
       COALESCE(MAX(s.minutes), 0) AS longest_span_minutes
FROM towers t
LEFT JOIN spans s ON s.tower_id = t.tower_id
GROUP BY t.tower_id
ORDER BY down_minutes DESC, t.tower_id;
