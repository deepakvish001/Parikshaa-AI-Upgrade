## Problem

**Fill the smudged counts so that the register is valid and the total of all entries is the largest.**

```text
Input        Output
4            10
-1 2 -1 -1
```

The godown starts at 0 and each scan changes the count by 1. The second entry is 2, so the first is 1, and the last two can keep rising to 3 and 4.

## Understand The Problem

- `seen[i]` is the count written after a scan, or `-1`.
- The start value 0 is also a known value.
- The sum can reach about 5 billion, so it needs 64 bits.

> **Note:** A readable entry limits the entries before it as much as the entries after it.

## Coming Up With The Solution

### Example 1: a late small entry

Take 3 scans with entries `-1 -1 1`. From the left the ceilings are 1, 2, 1. From the right, the second place is at most 1 + 1 = 2, and the first at most 3. So the filling is 1, 2, 1 with sum 4.

**Why this example?** The last entry cuts the climb short, and only information from the right can show this.

### Brute force

Try in or out for every scan. That is 2^n registers, which is hopeless for 100000 scans.

### Optimal

Between two places the count can differ by at most their distance. So each place has a ceiling: the minimum of value + distance over all known values. A left sweep and a right sweep, each lowering a value to its neighbour plus 1, compute it. These ceilings are the highest possible everywhere at once. They form a valid register exactly when known entries are unchanged and neighbours differ by exactly 1.

## Writing The Solution

Read the input, call `totalStock`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smudged-godown-stock-register-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Doing only the left sweep, or forgetting that two equal neighbours are not allowed.

**When values can move by one per step, bound them from both ends.**
