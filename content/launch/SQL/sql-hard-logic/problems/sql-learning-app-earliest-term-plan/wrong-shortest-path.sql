WITH RECURSIVE walk(course_id, term) AS (
  SELECT c.course_id, 1
  FROM courses AS c
  WHERE NOT EXISTS (SELECT 1 FROM prerequisites AS p
                    WHERE p.course_id = c.course_id AND p.prereq_id IS NOT NULL)
  UNION
  SELECT p.course_id, w.term + 1
  FROM walk AS w
  JOIN prerequisites AS p ON p.prereq_id = w.course_id
  WHERE w.term <= (SELECT COUNT(*) FROM courses)
)
SELECT c.course_id, c.title, MIN(w.term) AS earliest_term
FROM courses AS c
LEFT JOIN walk AS w ON w.course_id = c.course_id
GROUP BY c.course_id, c.title
ORDER BY earliest_term IS NULL, earliest_term, c.course_id;
