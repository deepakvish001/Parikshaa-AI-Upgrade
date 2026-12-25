## Problem

**Find the students who cleared every required module before its deadline, and rank them inside their batch by total best score, then by finishing date.**

## Understand The Problem

"Every required module" is relational division: the set of modules a student cleared must cover the required set. Retakes, ungraded rows and late rows all try to spoil the count.

> **Note:** Never count passing attempts to test "all modules". Two passes in one module are still one module.

## Coming Up With The Solution

Say Bhavna passes SQL Basics twice and never passes Joins. Counting rows gives 2, the number of required modules. **Why this example?** It shows why we must first make one row per student and module.

So work in layers. Keep only counted attempts. Group by student and module to get the best score and the first clearing date (NULL if never cleared). Group by student: `COUNT(cleared_on)` skips NULL, so it counts cleared modules. `SUM(best)` and `MAX(cleared_on)` give the total and the finishing date. Then `RANK()` with two sort keys.

## Writing The Solution

The second tab uses double `NOT EXISTS`: no required module exists that the student has not cleared. It needs an extra `EXISTS`, or an empty module list would certify everyone.

[[code-tabs]]

## Testing / Reflection

In the first sample, Chirag's Joins attempt came after the deadline, so he is out.

**Time complexity:** `O(A log A)` for A attempts: one join, two groupings and one sort for the ranking.

**Common mistakes:** `<` instead of `<=` on the deadline, `DENSE_RANK`, and taking the latest pass instead of the first one.
