## Problem

**Find the smallest delay `x` for which the money is enough to finish every test by `d[i] + x`.**

```text
Input     Output
3 8       2
5 4 1 2
7 5 3 6
8 4 2 3
```

Delay 2 gives the times 7, 9 and 10. The first test is cut to 1 minute for 6 rupees, so it ends at 1, the second at 6 and the third at 10. Delay 1 would need 9 rupees, more than the 8 we have.

## Understand The Problem

- All tests are there from minute 0 and one runs at a time.
- You pay per minute cut.
- The delay is the same for every test.

> **Note:** A larger delay never makes things harder. That is why the answer can be searched by halving.

## Coming Up With The Solution

### Example 1: the cheap minutes are in an earlier test

Test one: promise 5, 5 minutes, can go to 2 at 1 rupee. Test two: promise 6, 4 minutes, can go to 3 at 100 rupees. Test two ends at 9, so 3 minutes are cut from test one for 3 rupees.

**Why this example?** The late test is not the one to cut.

### Brute force

Try x from 0 upwards and solve each with a table over finish times. The times are far too large for this.

### Optimal

Search x between 0 and the total normal time. For one x, run tests by promised minute, which is the best order for deadlines. Keep every test seen in a min-heap by cost. While the finish time is past d + x, cut minutes from the cheapest one. Those minutes help all later tests too. Stop if nothing is left to cut or the money runs out.

## Writing The Solution

Read the input, call `smallestDelay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lab-reports-smallest-common-de-run]]

The time complexity is O(n log n log(total time)) and the extra space is O(n).

Common mistake: cutting only the late test, or stopping when the money is used exactly.

**Binary search the promise, then pay for the cheapest minutes only when forced.**
