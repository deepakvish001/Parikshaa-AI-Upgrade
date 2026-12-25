WITH passed AS MATERIALIZED (
  SELECT a.student_id, a.module_id, MIN(a.attempted_on) AS first_pass
  FROM attempts AS a
  JOIN required_modules AS r ON r.module_id = a.module_id
  WHERE a.attempted_on <= r.deadline AND a.score >= r.pass_mark
  GROUP BY a.student_id, a.module_id
),
best AS MATERIALIZED (
  SELECT a.student_id, a.module_id, MAX(a.score) AS score
  FROM attempts AS a
  JOIN required_modules AS r ON r.module_id = a.module_id
  WHERE a.attempted_on <= r.deadline
  GROUP BY a.student_id, a.module_id
),
eligible AS MATERIALIZED (
  SELECT s.student_id, s.name, s.batch,
         (SELECT SUM(b.score) FROM best AS b WHERE b.student_id = s.student_id) AS total_score,
         (SELECT MAX(p.first_pass) FROM passed AS p WHERE p.student_id = s.student_id) AS completed_on
  FROM students AS s
  WHERE EXISTS (SELECT 1 FROM required_modules)
    AND NOT EXISTS (
      SELECT 1 FROM required_modules AS r
      WHERE NOT EXISTS (
        SELECT 1 FROM passed AS p
        WHERE p.student_id = s.student_id AND p.module_id = r.module_id))
)
SELECT e.batch,
       1 + (SELECT COUNT(*) FROM eligible AS o
            WHERE o.batch = e.batch
              AND (o.total_score > e.total_score
                   OR (o.total_score = e.total_score AND o.completed_on < e.completed_on))) AS rank_in_batch,
       e.student_id, e.name, e.total_score, e.completed_on
FROM eligible AS e
ORDER BY e.batch, rank_in_batch, e.student_id;
