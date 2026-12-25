WITH steps AS (
  SELECT r.roll_id, s.label_no AS no,
         LEAD(s.label_no) OVER (PARTITION BY r.roll_id ORDER BY s.label_no) AS next_no
  FROM rolls r
  JOIN scans s ON s.roll_id = r.roll_id AND s.label_no BETWEEN r.first_no AND r.last_no
)
SELECT roll_id, no + 1 AS missing_from, next_no - 1 AS missing_to, next_no - no - 1 AS missing_count
FROM steps
WHERE next_no > no + 1
ORDER BY roll_id, missing_from;
