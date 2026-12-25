## Problem

**Give each banner to a press so that all are on time and the bill is smallest.**

```text
Input      Output
4          7
2 2 1 10
2 4 1 10
3 5 8 3
1 7 2 6
```

Banners 1 and 2 are cheap on press A and fit there. Banner 3 is cheap on press B.

## Understand The Problem

- A banner takes the same minutes on both presses, only the price differs.
- A press never needs to wait.
- `-1` means even the best split misses a deadline.

> **Note:** `d` is at most 10^4, which is why a table over minutes is small enough.

## Coming Up With The Solution

### Example 1: a cheap press that gets full

Take banners (2, 2), (2, 4) and (2, 4) as (t, d), all cheaper on A. A can hold the first two, ending at 2 and 4. The third must go to B, ending at 2. With a price of 1 on A and 5 on B the bill is 7.

**Why this example?** The cheap choice is not always possible.

### Brute force

Try all 2^n ways of choosing the presses. For 300 banners that is hopeless.

### Optimal

First fix which banners a press gets. If two neighbours on it are out of deadline order, swapping them cannot make any banner late, so deadline order is safest. Therefore process all banners sorted by `d`, and both presses follow it. After the first k banners the loads add to their total, so only the load of press A is unknown. For each load keep the least bill, and try both presses for the next banner when its deadline allows. That is `n` times `D` steps.

## Writing The Solution

Read the input, call `leastBill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-banner-presses-every-deadl-run]]

The time complexity is O(n · D), D is the largest deadline and the extra space is O(D).

Common mistake: putting each banner greedily on its cheaper press.

**Exchange argument fixes the order; the table only has to choose.**
