## Problem

**For each trainee, count the cleared drills and add up their penalty.**

```text
Input       Output
1           2 30
6 10
3 7 FAIL
5 7 JAM
8 7 PASS
9 4 FAIL
12 9 PASS
15 7 FAIL
```

Drill 7 has one real fail before its pass at minute 8, so it costs 18. Drill 9 costs 12. Drill 4 costs nothing, and the total is 30.

## Understand The Problem

- Only the first `PASS` of a drill matters, and the `FAIL`s before it.
- `JAM` changes nothing.
- Each trainee is a separate test case.

> **Note:** Drill numbers go up to a billion, so use a map or a set and not an array indexed by the number.

## Coming Up With The Solution

### Example 1: a fail that never gets repaid

With `f = 5`, take FAIL on drill 2 at minute 1, FAIL on drill 3 at minute 2 and PASS on drill 3 at minute 6. Drill 3 costs 6 + 5 = 11. Drill 2 is not cleared, so its fail costs nothing. The answer is 1 11.

**Why this example?** Adding the penalty at the moment of the fail would give 16, which is the most common slip.

### Brute force

For every PASS, look back over the whole log. This is quadratic, too slow for 40000 attempts, but perfect to compare with on tiny logs.

### Optimal

Read the log in order. Skip cleared drills. On a FAIL raise that drill's counter. On a PASS mark it cleared and add `minute + f × counter`. Use a 64-bit total.

## Writing The Solution

Read the input, call `drillScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:signal-drill-penalty-score-run]]

The time complexity is O(n) expected per log and the extra space is O(n).

Common mistake: declaring the map outside the loop over trainees and never clearing it.

**In a multi-test problem, everything you remember must be born inside the case.**
