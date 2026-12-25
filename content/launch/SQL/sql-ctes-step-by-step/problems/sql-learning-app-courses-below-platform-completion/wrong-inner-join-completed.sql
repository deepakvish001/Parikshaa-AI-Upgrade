WITH per_course AS (
  SELECT a.course_id, a.enrolled, d.completed
  FROM (SELECT course_id, COUNT(*) AS enrolled FROM enrolments GROUP BY course_id) AS a
  JOIN (SELECT course_id, COUNT(*) AS completed FROM enrolments
        WHERE completed_on IS NOT NULL GROUP BY course_id) AS d ON d.course_id = a.course_id
),
platform AS (
  SELECT SUM(enrolled) AS total_enrolled, SUM(completed) AS total_completed
  FROM per_course
)
SELECT c.course_id, c.title, p.enrolled, p.completed,
       ROUND(100.0 * p.completed / p.enrolled, 1) AS rate_pct
FROM per_course AS p
JOIN courses AS c ON c.course_id = p.course_id
CROSS JOIN platform AS t
WHERE p.completed * t.total_enrolled < t.total_completed * p.enrolled
ORDER BY 1.0 * p.completed / p.enrolled, c.course_id;
