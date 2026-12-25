WITH RECURSIVE size AS (
  SELECT COUNT(*) AS total FROM courses
),
walk(course_id, term) AS (
  SELECT course_id, 1 FROM courses
  UNION
  SELECT p.course_id, w.term + 1
  FROM walk AS w
  JOIN prerequisites AS p ON p.prereq_id = w.course_id
  CROSS JOIN size AS s
  WHERE w.term <= s.total
),
deepest AS (
  SELECT course_id, MAX(term) AS term
  FROM walk
  GROUP BY course_id
)
SELECT c.course_id, c.title,
       CASE WHEN d.term <= s.total THEN d.term END AS earliest_term
FROM courses AS c
JOIN deepest AS d ON d.course_id = c.course_id
CROSS JOIN size AS s
ORDER BY earliest_term IS NULL, earliest_term, c.course_id;
