WITH RECURSIVE needs(course_id, need_id) AS (
  SELECT course_id, prereq_id FROM prerequisites WHERE prereq_id IS NOT NULL
  UNION
  SELECT n.course_id, p.prereq_id
  FROM needs AS n
  JOIN prerequisites AS p ON p.course_id = n.need_id
  WHERE p.prereq_id IS NOT NULL
)
SELECT c.course_id, c.title,
       CASE WHEN SUM(n.need_id = c.course_id) > 0 THEN NULL
            ELSE COUNT(n.need_id) + 1 END AS earliest_term
FROM courses AS c
LEFT JOIN needs AS n ON n.course_id = c.course_id
GROUP BY c.course_id, c.title
ORDER BY earliest_term IS NULL, earliest_term, c.course_id;
