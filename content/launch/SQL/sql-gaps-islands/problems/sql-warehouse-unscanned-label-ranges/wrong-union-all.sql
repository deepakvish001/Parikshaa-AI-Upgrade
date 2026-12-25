WITH points AS (
  SELECT r.roll_id, s.label_no AS no
  FROM rolls r
  JOIN scans s ON s.roll_id = r.roll_id AND s.label_no BETWEEN r.first_no AND r.last_no
  UNION ALL
  SELECT roll_id, first_no - 1 FROM rolls
  UNION ALL
  SELECT roll_id, last_no + 1 FROM rolls
),
steps AS (
  SELECT roll_id, no, LEAD(no) OVER (PARTITION BY roll_id ORDER BY no) AS next_no
  FROM points
)
SELECT roll_id, no + 1 AS missing_from, next_no - 1 AS missing_to, next_no - no - 1 AS missing_count
FROM steps
WHERE next_no <> no + 1
ORDER BY roll_id, missing_from;
