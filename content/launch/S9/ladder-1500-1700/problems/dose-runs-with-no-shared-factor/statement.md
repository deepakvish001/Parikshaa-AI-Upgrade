A ward lists `n` dose timers in a row. Timer `i` rings every `a[i]` hours. All timers were started together.

A **run** is a group of neighbouring timers in the list. A run is **calm** if no two of its timers have a common factor greater than `1`. A run of one timer is always calm, and a timer with `a[i] = 1` shares a factor with nobody.

**Count the calm runs.**

Write the function `countRuns(n, a)` (in Python and C: `count_runs`) that returns this count.
