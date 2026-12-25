## Problem

**Count trios of drivers where all pairs know each other or none do.**

```text
Input   Output
5       4
1 3
3 5
6 8
7 9
10 12
```

In sample 1 drivers 1, 2, 3 and 4 know one person each, and driver 5 knows nobody. The mixed corners are 3 + 3 + 3 + 3 = 12, so 6 trios are unfair out of 10.

## Understand The Problem

- "Know" means the two duty ranges share a minute, ends included.
- Fair means all three pairs or none.
- Only the number of people each driver knows will matter.

> **Note:** Two ranges are apart only when one ends before the other starts.

## Coming Up With The Solution

### Example 1: a chain of three and a loner

Take duties 1-4, 4-6, 6-8, 10-11. The known numbers are 1, 2, 1, 0. Mixed corners: 1*2 + 2*1 + 1*2 + 0 = 6, so 3 trios are unfair and 4 - 3 = 1 is fair: drivers 1, 3 and 4.

**Why this example?** The one fair trio is the "nobody knows" kind, which is easy to forget.

### Brute force

Check all trios. Even 45000 drivers give about 10^13 of them.

### Optimal

Count the unfair trios. Such a trio has one or two acquainted pairs. In both cases exactly two of its drivers have one acquaintance and one stranger inside it. So adding d * (n - 1 - d) over all drivers counts each unfair trio twice. The value d is n - 1 minus those who end before he starts and those who start after he ends; both come from sorted arrays with binary search.

## Writing The Solution

Read the input, call `fairTrios`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:duty-trios-all-meet-or-none-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: treating ranges that only touch as apart.

**Counting mixed corners turns a triple problem into one number per person.**
