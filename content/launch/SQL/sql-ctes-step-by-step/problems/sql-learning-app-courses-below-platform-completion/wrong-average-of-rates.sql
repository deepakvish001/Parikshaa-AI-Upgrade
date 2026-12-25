WITH per_course AS (
  SELECT course_id, COUNT(*) AS enrolled, COUNT(completed_on) AS completed
  FROM enrolments
  GROUP BY course_id
),
platform AS (
  SELECT AVG(1.0 * completed / enrolled) AS avg_rate
  FROM per_course
)
SELECT c.course_id, c.title, p.enrolled, p.completed,
       ROUND(100.0 * p.completed / p.enrolled, 1) AS rate_pct
FROM per_course AS p
JOIN courses AS c ON c.course_id = p.course_id
CROSS JOIN platform AS t
WHERE 1.0 * p.completed / p.enrolled < t.avg_rate
ORDER BY 1.0 * p.completed / p.enrolled, c.course_id;
