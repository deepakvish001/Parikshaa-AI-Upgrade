## Problem

**Cut the line of parcels into the fewest trolley loads that obey both limits and the glass rule.**

```text
Input         Output
6 10 3        3
2 3 4 1 1 1
010000
```

The first trolley gets weights 2 and 3 and stops because of the glass. The second gets 4, 1 and 1, which reaches the limit of 3 parcels. The last parcel needs a third trolley.

## Understand The Problem

- The order of the parcels cannot change.
- A trolley has a weight limit `W` and a count limit `c`.
- Glass closes its trolley.

> **Note:** A parcel heavier than `W` makes the whole task impossible, even if it is the last one.

## Coming Up With The Solution

### Example 1: the glass rule

Take `W = 20`, `c = 3` and three parcels of weight 1 where the first is glass. The first trolley closes after one parcel. The other two share a trolley. The answer is 2.

**Why this example?** The limits alone would allow one trolley, so only the glass forces the cut.

### Brute force

For every position, try all possible last trolleys and take the best. It can be `n` times `c` steps.

### Optimal

Load greedily. Stopping a trolley early only leaves more parcels for later, and a later trolley that starts earlier in the line can never go further than one that starts later. So keep loading while the parcel fits by weight and count and the trolley is not closed. Otherwise open a new trolley. Keep the load in a 64-bit number, as `load + w` can reach 4 billion.

## Writing The Solution

Read the input, call `trolleysNeeded`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:parcel-trolleys-with-glass-on-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: dividing the total weight by `W`, or treating a full trolley of exactly `W` as too full.

**When the order is fixed, fill each box as far as the rules allow.**
