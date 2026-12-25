WITH counted AS (
  SELECT a.student_id, a.module_id, a.score, a.attempted_on, r.pass_mark
  FROM attempts AS a
  JOIN required_modules AS r ON r.module_id = a.module_id
  WHERE a.score IS NOT NULL AND a.attempted_on <= r.deadline
),
per_module AS (
  SELECT student_id, module_id, MAX(score) AS best,
         MIN(CASE WHEN score >= pass_mark THEN attempted_on END) AS cleared_on
  FROM counted
  GROUP BY student_id, module_id
),
eligible AS (
  SELECT student_id, SUM(best) AS total_score, MAX(cleared_on) AS completed_on
  FROM per_module
  GROUP BY student_id
  HAVING student_id IN (
    SELECT student_id FROM counted
    WHERE score >= pass_mark
    GROUP BY student_id
    HAVING COUNT(*) >= (SELECT COUNT(*) FROM required_modules))
)
SELECT s.batch,
       RANK() OVER (PARTITION BY s.batch ORDER BY e.total_score DESC, e.completed_on) AS rank_in_batch,
       s.student_id, s.name, e.total_score, e.completed_on
FROM eligible AS e
JOIN students AS s ON s.student_id = e.student_id
ORDER BY s.batch, rank_in_batch, s.student_id;
