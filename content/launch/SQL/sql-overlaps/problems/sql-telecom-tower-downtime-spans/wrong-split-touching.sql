WITH ordered AS (
  SELECT tower_id, outage_id, started_at, ended_at,
         MAX(ended_at) OVER (PARTITION BY tower_id ORDER BY started_at, ended_at, outage_id
                             ROWS BETWEEN UNBOUNDED PRECEDING AND 1 PRECEDING) AS reach
  FROM outages
  WHERE ended_at IS NOT NULL
),
flagged AS (
  SELECT tower_id, started_at, ended_at,
         SUM(CASE WHEN reach IS NULL OR started_at >= reach THEN 1 ELSE 0 END)
           OVER (PARTITION BY tower_id ORDER BY started_at, ended_at, outage_id
                 ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS span_no
  FROM ordered
),
spans AS (
  SELECT tower_id, span_no,
         CAST(ROUND((julianday(MAX(ended_at)) - julianday(MIN(started_at))) * 1440) AS INTEGER) AS minutes
  FROM flagged
  GROUP BY tower_id, span_no
)
SELECT t.tower_id,
       COUNT(s.span_no) AS outage_spans,
       COALESCE(SUM(s.minutes), 0) AS down_minutes,
       COALESCE(MAX(s.minutes), 0) AS longest_span_minutes
FROM towers t
LEFT JOIN spans s ON s.tower_id = t.tower_id
GROUP BY t.tower_id
ORDER BY down_minutes DESC, t.tower_id;
