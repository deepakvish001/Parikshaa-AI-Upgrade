You have `n` numbers `a[i]` in a row.

A **run** is a group of neighbouring numbers. A run is **calm** if no two of its numbers have a common factor greater than `1`. A run of one number is always calm, and `a[i] = 1` shares a factor with nobody.

**Count the calm runs.**

Write the function `countRuns(n, a)` (in Python and C: `count_runs`) that returns this count.
