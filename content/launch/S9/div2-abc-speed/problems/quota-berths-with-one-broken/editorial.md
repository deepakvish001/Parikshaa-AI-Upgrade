## Problem

**Mark k different working berths with total s, or report that none exist.**

```text
Input      Output
8 3 12 4   1 3 8
```

One berth from above 4 and two from below make sums from 8 to 13, and 12 is inside.

## Understand The Problem

- Berth numbers are all different and never `b`.
- Exactly `k` berths are used.
- Any correct set is accepted.

> **Note:** The broken berth leaves two solid blocks, 1 to b - 1 and b + 1 to n.

## Coming Up With The Solution

### Example 1: a sum that needs the upper block

Take n = 7, k = 2, b = 4, s = 8. With no berth above 4 the largest sum is 2 + 3 = 5. With one, sums run from 6 to 10. Start with 1 and 5, lift 5 by 2 to 7. The set 1, 7 adds to 8.

**Why this example?** The first choice of t fails, so the code must try the next one.

### Brute force

Try every set of k berths. For k near n / 2 the number of sets is astronomical.

### Optimal

In one solid block, c different numbers can make every sum from the smallest to the largest, because you can raise one number by 1 at a time. So for t berths above b and k - t below, the totals are one range too, with ends given by formulas. Try each t. When s fits, start from the smallest set. Lift the largest number as far as it goes, then the next one, first in the upper block and then in the lower one. The numbers stay different.

## Writing The Solution

Read the input, call `pickBerths`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:quota-berths-with-one-broken-run]]

The time complexity is O(n) and the extra space is O(k).

Common mistake: solving as if all berths worked and then moving b by one. The sum changes.

**A hole in the number line splits it into two easy blocks.**
