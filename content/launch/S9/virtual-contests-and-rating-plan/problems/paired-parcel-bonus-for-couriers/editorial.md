## Problem

**Give every parcel to one of its two couriers so that as many couriers as possible hold an even number.**

```text
Input   Output
3 3     2
1 2
2 3
1 3
```

All three parcels connect the three couriers. Three is odd, so someone is odd, and one odd courier is enough.

## Understand The Problem

- Each parcel is a link between couriers `a[j]` and `b[j]`.
- Choosing a courier changes only the parity of that one courier.
- Groups that are not linked are independent.

> **Note:** The answer never needs the real assignment, only the groups and their parcel counts.

## Coming Up With The Solution

### Example 1: two separate single parcels

Take 4 couriers and parcels (1, 2) and (3, 4). The total is 2, which is even, but each group holds 1 parcel, so each has one odd courier. The answer is 2, not 4.

**Why this example?** It shows that the total alone is not enough; every group must be checked.

### Brute force

Try both choices for every parcel, 2^m assignments. It is impossible for 60000 parcels.

### Optimal

In one group the odd counts add up to the parity of its parcel count, so an odd group has at least one odd courier. This bound is reached: take a spanning tree, assign the other parcels freely, then handle the tree from the leaves upward. Each courier takes or passes the edge to his parent to become even. Only the root may stay odd. So find the groups with union-find and subtract the groups with an odd number of parcels from n.

## Writing The Solution

Read the input, call `happyCouriers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:paired-parcel-bonus-for-courie-run]]

The time complexity is O((n + m) · α) and the extra space is O(n).

Common mistake: Counting groups with an odd number of couriers instead of parcels.

**Parity is fixed per group, and a spanning tree can fix everyone else.**
