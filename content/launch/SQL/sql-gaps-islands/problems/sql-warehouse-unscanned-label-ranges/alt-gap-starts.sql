WITH points AS (
  SELECT r.roll_id, s.label_no AS no
  FROM rolls r
  JOIN scans s ON s.roll_id = r.roll_id
  WHERE s.label_no >= r.first_no AND s.label_no <= r.last_no
  UNION
  SELECT roll_id, first_no - 1 FROM rolls
  UNION
  SELECT roll_id, last_no + 1 FROM rolls
),
gap_starts AS (
  SELECT p.roll_id, p.no + 1 AS missing_from
  FROM points p
  JOIN rolls r ON r.roll_id = p.roll_id
  WHERE p.no < r.last_no
    AND NOT EXISTS (SELECT 1 FROM points q WHERE q.roll_id = p.roll_id AND q.no = p.no + 1)
),
ranges AS (
  SELECT g.roll_id, g.missing_from,
         (SELECT MIN(q.no) FROM points q WHERE q.roll_id = g.roll_id AND q.no > g.missing_from) - 1 AS missing_to
  FROM gap_starts g
)
SELECT roll_id, missing_from, missing_to, missing_to - missing_from + 1 AS missing_count
FROM ranges
ORDER BY roll_id, missing_from;
