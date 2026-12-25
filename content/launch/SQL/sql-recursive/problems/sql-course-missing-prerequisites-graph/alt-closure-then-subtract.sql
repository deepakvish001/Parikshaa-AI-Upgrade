WITH RECURSIVE closure(target_id, course_id) AS (
  SELECT course_id, prereq_id FROM prerequisites
  WHERE course_id IN (SELECT course_id FROM enrol_requests)
  UNION
  SELECT z.target_id, p.prereq_id
  FROM closure AS z
  JOIN prerequisites AS p ON p.course_id = z.course_id
),
passed AS (
  SELECT DISTINCT student_id, course_id FROM attempts WHERE score >= 40
)
SELECT r.student_id, r.course_id, z.course_id AS missing_course_id, c.title AS missing_title
FROM enrol_requests AS r
JOIN closure AS z ON z.target_id = r.course_id
JOIN courses AS c ON c.course_id = z.course_id
LEFT JOIN passed AS d ON d.student_id = r.student_id AND d.course_id = z.course_id
WHERE d.course_id IS NULL
ORDER BY r.student_id, r.course_id, z.course_id;
