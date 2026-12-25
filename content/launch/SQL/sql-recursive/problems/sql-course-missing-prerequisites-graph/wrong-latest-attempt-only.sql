WITH RECURSIVE needed(student_id, target_id, course_id) AS (
  SELECT r.student_id, r.course_id, p.prereq_id
  FROM enrol_requests AS r
  JOIN prerequisites AS p ON p.course_id = r.course_id
  UNION
  SELECT n.student_id, n.target_id, p.prereq_id
  FROM needed AS n
  JOIN prerequisites AS p ON p.course_id = n.course_id
)
SELECT n.student_id,
       n.target_id AS course_id,
       n.course_id AS missing_course_id,
       c.title AS missing_title
FROM needed AS n
JOIN courses AS c ON c.course_id = n.course_id
WHERE NOT EXISTS (
  SELECT 1 FROM attempts AS a
  WHERE a.student_id = n.student_id
    AND a.course_id = n.course_id
    AND a.score >= 40
    AND a.attempted_on = (SELECT MAX(x.attempted_on) FROM attempts AS x
                          WHERE x.student_id = a.student_id AND x.course_id = a.course_id)
)
ORDER BY n.student_id, n.target_id, n.course_id;
