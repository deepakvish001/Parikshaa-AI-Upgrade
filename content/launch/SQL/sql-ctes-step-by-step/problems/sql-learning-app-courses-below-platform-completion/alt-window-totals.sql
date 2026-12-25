WITH per_course AS (
  SELECT c.course_id, c.title, COUNT(*) AS enrolled, COUNT(e.completed_on) AS completed
  FROM courses AS c
  JOIN enrolments AS e ON e.course_id = c.course_id
  GROUP BY c.course_id, c.title
),
with_totals AS (
  SELECT *, SUM(enrolled) OVER () AS total_enrolled, SUM(completed) OVER () AS total_completed
  FROM per_course
)
SELECT course_id, title, enrolled, completed, ROUND(100.0 * completed / enrolled, 1) AS rate_pct
FROM with_totals
WHERE completed * total_enrolled < total_completed * enrolled
ORDER BY 1.0 * completed / enrolled, course_id;
