## Problem

**Describe a whole test in one row: how many students, how many appeared, best, worst, average and the number of different scores.**

## Understand The Problem

Nothing is grouped or filtered. The catch is that the columns count different things.

> **Note:** A query made only of aggregates returns exactly one row, even when the table is empty.

## Coming Up With The Solution

Think of marks 80, 80, 0 and NULL.

**Why this example?** It has a repeated score, a real zero and an absent student, which are the three places where the counts differ.

There are 4 students. Only 3 appeared, so `appeared` comes from `COUNT(marks)`. The lowest mark is 0, not NULL, because `MIN` skips NULL. The average is 160 / 3, which rounds to 53.3. The different scores are 80 and 0, so the last column is 2.

## Writing The Solution

Each column is one function: `COUNT(*)`, `COUNT(marks)`, `MAX`, `MIN`, `AVG` inside `ROUND`, and `COUNT(DISTINCT marks)`. They can sit side by side because each one reads the same set of rows.

[[code-tabs]]

## Testing / Reflection

On the sample, the sum is 312 over 4 students, giving 78.0. With everyone absent, `students` is still the class size, `appeared` and `different_marks` are 0, and the other three are NULL.

**Time complexity:** a single scan is `O(n)`; `COUNT(DISTINCT marks)` also keeps the values seen, using a temporary index, so `O(n log n)` in the worst case.

**Common mistakes:** `COUNT(*)` for `appeared`; forgetting `DISTINCT`; dividing two integers, which silently cuts off the decimals.
