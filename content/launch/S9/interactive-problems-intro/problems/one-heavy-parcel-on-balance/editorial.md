## Problem

**Find the one heavy parcel, or learn that there is none, with as few weighings as a three-way balance allows.**

```text
Input   Output
26 20   20
```

With 27 possibilities (26 parcels and "none"), each weighing must leave at most a third: 9, then 3, then 1.

## Understand The Problem

- `weigh` compares two ranges of equal length.
- The answer 0 means that no parcel is heavy.
- All normal parcels weigh the same, so any cleared parcel is a reference.

> **Note:** There are `n + 1` possible answers, not `n`. This extra one decides the limit.

## Coming Up With The Solution

### Example 1: eight parcels and two weighings

Take `n = 8`, so 9 possibilities. Weigh 1-3 against 4-6. If they are equal, the answer is 7, 8 or none. Now weigh 7 against 8: a heavier side names the parcel, and equal means none.

**Why this example?** It shows that the group kept aside can carry "none" along with its parcels.

### Brute force

Compare parcel 1 with each of the others. That is up to `n - 1` weighings, hopeless for a billion parcels.

### Optimal

Count the possibilities `N`: suspects plus one if "none" is still open. Let `W` be the largest power of 3 below `N`. Put `m = ceil((N - W) / 2)` suspects in each pan. A heavier pan leaves `m ≤ W` suspects; equal pans leave `N - 2m ≤ W` possibilities. So every weighing divides the possibilities by about three. One corner case remains: one suspect and "none". There is nothing to split, so weigh that suspect against any cleared parcel.

## Writing The Solution

Read the input, call `heavyParcel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-heavy-parcel-on-balance-run]]

The time complexity is O(log n) weighings, base 3 and the extra space is O(1).

Common mistake: halving the suspects. It wastes the third result of the balance and runs out of weighings.

**When a question has three answers, cut the possibilities into three.**
