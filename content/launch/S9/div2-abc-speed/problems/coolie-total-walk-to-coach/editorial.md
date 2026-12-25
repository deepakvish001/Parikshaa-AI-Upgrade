## Problem

**Find how many metres the coolie walks to move all the bags, stopping at the coach.**

```text
Input    Output
7 3 50   250
```

There are 7 bags and he takes 3 at a time, so he needs 3 loaded trips. He walks to the coach 3 times and back only 2 times. That is 5 walks of 50 metres, so 250.

## Understand The Problem

- `n` is the number of bags, `k` the most he carries at once, `d` the distance in metres.
- He starts at the gate, where the bags are.
- The walk back after the last bag is not counted.

> **Note:** Carrying fewer than `k` bags on some trip never helps, because it can only add trips.

## Coming Up With The Solution

### Example 1: an exact fit

Take 6 bags, 3 at a time, 20 metres. Two loaded trips are enough. He goes to the coach, comes back, and goes once more. That is 3 walks, so 60 metres.

**Why this example?** Here `k` divides `n`, the case where writing `n // k + 1` for the trips goes wrong.

### Brute force

Carry one load after another in a loop. With 1000000000 bags and 1 bag per trip the loop runs a billion times, which is too slow.

### Optimal

The number of loaded trips is `t = (n + k - 1) // k`, which is `n / k` rounded up. Each loaded trip is one walk of `d` metres to the coach. Between two loaded trips there is one walk back, so there are `t - 1` of them. The total is `(2t - 1) * d`. It can reach about 2 followed by 18 zeros, so it needs a 64-bit type.

## Writing The Solution

Read the input, call `walkedMetres`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coolie-total-walk-to-coach-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: counting the walk back after the last trip, or keeping the answer in a 32-bit integer.

**Count the walks first, and only then multiply by the distance.**
