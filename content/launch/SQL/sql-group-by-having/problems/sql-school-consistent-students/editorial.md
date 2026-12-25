## Problem

**List the students who wrote at least 3 tests and never scored below 60, with their test count and lowest mark.**

In the sample only Aman qualifies: three tests, lowest 65.

## Understand The Problem

> **Note:** "Every time" is a statement about the worst case. If the smallest mark is 60 or more, all of them are.

- **Who is a student?** A `roll_no`. Names can repeat.
- **Absent tests:** `marks` is NULL. They are neither written nor zero.
- **Order:** best lowest mark first, then roll number.

## Coming Up With The Solution

Take Bharti: 95, 42, 90. The average is above 75, yet one test went badly.

**Why this example?** It shows why `AVG` is the wrong tool, and why filtering rows first is dangerous: `WHERE marks >= 60` would hide the 42 and leave two clean marks. With one more good test she would slip through.

So first group everything a student has, then judge the group. `MIN(marks)` gives the worst mark, and `COUNT(marks)` counts only written tests, because aggregates skip NULL.

> **Note:** `WHERE` chooses rows before grouping. `HAVING` chooses groups after it.

## Writing The Solution

Group by `roll_no` and `student`, put both rules in `HAVING`, and sort. The second tab drops absent rows first (safe, they never count) and asks for zero marks below 60.

[[code-tabs]]

## Testing / Reflection

Check the limits: exactly 60 and exactly 3 tests both qualify. A student absent for every test has a count of 0 and drops out. Two students called Neha stay separate.

**Time complexity:** one scan and a grouping, about `O(n log n)`, plus sorting the qualifying students.

**Common mistakes:** `COUNT(*)`, which counts absences; filtering low marks in `WHERE`; grouping by name alone.
