WITH RECURSIVE needs(course_id, need_id) AS (
  SELECT course_id, prereq_id FROM prerequisites WHERE prereq_id IS NOT NULL
  UNION
  SELECT n.course_id, p.prereq_id
  FROM needs AS n
  JOIN prerequisites AS p ON p.course_id = n.need_id
  WHERE p.prereq_id IS NOT NULL
),
looped AS (
  SELECT course_id FROM needs WHERE course_id = need_id
),
stuck AS (
  SELECT course_id FROM looped
  UNION
  SELECT course_id FROM needs WHERE need_id IN (SELECT course_id FROM looped)
),
walk(course_id, term) AS (
  SELECT course_id, 1 FROM courses WHERE course_id NOT IN (SELECT course_id FROM stuck)
  UNION
  SELECT p.course_id, w.term + 1
  FROM walk AS w
  JOIN prerequisites AS p ON p.prereq_id = w.course_id
  WHERE p.course_id NOT IN (SELECT course_id FROM stuck)
)
SELECT c.course_id, c.title, MAX(w.term) AS earliest_term
FROM courses AS c
LEFT JOIN walk AS w ON w.course_id = c.course_id
GROUP BY c.course_id, c.title
ORDER BY earliest_term IS NULL, earliest_term, c.course_id;
