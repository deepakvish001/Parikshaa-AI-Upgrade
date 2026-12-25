## Problem

**For each enrol request, list every direct or indirect prerequisite that this student has not passed.**

## Understand The Problem

Prerequisites form a graph, not a tree: two courses can share a base course. So one course can be reached by several routes, yet must be listed once.

> **Note:** Keep two jobs apart. First find **all** required courses, then remove the passed ones. Filtering during the walk hides what lies behind a passed course.

**Why this example?** Algebra is two steps below Calculus, so looking only at direct prerequisites would miss it.

## Coming Up With The Solution

The anchor joins each request to its direct prerequisites, carrying the student and the target course. The recursive step takes a needed course and adds what it requires.

Here `UNION`, not `UNION ALL`, is right. A shared base course arrives twice with the same three values and is kept once. It also stops the walk from repeating work, so large graphs do not explode.

Then use `NOT EXISTS`: no attempt by **this** student for **this** course with `score >= 40`. A NULL score fails that test, so a pending result counts as not passed, and any old pass still counts.

## Writing The Solution

[[code-tabs]]

```sql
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
)
ORDER BY n.student_id, n.target_id, n.course_id;
```

## Testing / Reflection

Test a diamond, a passed course in the middle of a chain, scores 39 and 40, a pending result, a failed retake after a pass, and two students with different histories.

Time complexity, with `q` requests, `v` courses and `e` links, the walk makes at most `q * v` rows and follows at most `q * e` links; `UNION` adds a duplicate check of O(log) each. The primary key of `prerequisites` serves the lookup; an index on `attempts(student_id, course_id)` speeds up `NOT EXISTS`.

The list this returns is also a study plan: the app can show it next to the enrol button and link each missing course.
