## Problem

**Give every course the first term in which all its prerequisites are already done, or NULL if that day never comes.**

## Understand The Problem

A course sits one term after the **latest** of its prerequisites. So its term is the number of courses on the longest chain ending at it. These are the levels of a topological order.

- Courses with no real prerequisite are in term 1.
- A circle, and everything behind it, has no term.

> **Note:** The minimum number of terms for the whole plan is the longest chain, because courses in a chain can never share a term.

## Coming Up With The Solution

**Why this example?** In the second sample, Machine Learning has a chain of length 2 and one of length 3. The shorter one says term 2, which is wrong. Capstone is not on the circle, yet it is stuck too.

SQLite has no loop that peels off finished courses, but a recursive CTE can list chain lengths: every course at length 1, then every dependent one longer. `UNION` keeps each `(course_id, term)` once, so many equal paths stay cheap.

On a circle the lengths grow forever. A chain without a repeat cannot hold more courses than the table has, so we let the walk reach `total + 1` and stop. Exactly the courses on or behind a circle get that far.

## Writing The Solution

[[code-tabs]]

## Testing / Reflection

Check uneven chains, a self-loop, a course behind a circle that also has a normal prerequisite, repeated and blank rows.

**Time complexity:** the walk has at most `n * (n + 1)` pairs for `n` courses, and each pair follows its dependents through an index, so about `O(n * e)` for `e` rows. The grouping and sort add `O(n log n)`. A clean graph produces far fewer pairs.

Common mistakes: using `MIN`, counting all prerequisites instead of the longest chain, and forgetting courses that only depend on a circle.
