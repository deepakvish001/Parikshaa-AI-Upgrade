## Problem

**Find the length of the shelf that has parcels of at least k different firms over it.**

```text
Input    Output
3 2      4
1 0 6
2 4 10
1 5 8
```

Firm 1 has parcels 0 to 6 and 5 to 8, together 0 to 8. Firm 2 has 4 to 10. Both firms are present from 4 to 8, which is 4 cm.

## Understand The Problem

- A parcel covers the marks from l to r, so its length is r - l.
- Only different firms are counted, not parcels.
- Two parcels that only touch share no length.

> **Note:** The answer is never more than 10^9, so a normal integer is enough.

## Coming Up With The Solution

### Example 1: a long parcel with a small one of the same firm

Take k = 2. Firm 1 has 0 to 9 and 2 to 3. Firm 2 has 5 to 12. Merged, firm 1 is just 0 to 9. Events: +1 at 0, +1 at 5, -1 at 9, -1 at 12. Two firms are present from 5 to 9, so the answer is 4.

**Why this example?** The small parcel must not add a second firm, and it must not cut the long one short.

### Brute force

Cut the shelf at all ends and, for every piece, collect the set of firms by looking at every parcel. With 30000 parcels this is more than a billion checks.

### Optimal

A usual sweep counts parcels, not firms. Fix that before the sweep: sort by firm and start, and merge the parcels of each firm into pieces that do not overlap. Now each firm adds at most 1 at any point. Make +1 and -1 events from the pieces, sweep them, and add the gap to the previous event whenever at least k were present.

## Writing The Solution

Read the input, call `sharedLength`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shelf-length-shared-by-firms-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: setting the end of a merged piece to the last parcel's end instead of the larger of the two.

**When a count is over different groups, clean each group first and then sweep.**
