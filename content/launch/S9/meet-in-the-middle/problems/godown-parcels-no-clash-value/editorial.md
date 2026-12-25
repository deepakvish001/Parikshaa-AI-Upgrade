## Problem

**Find the largest value of a set with no clashing pair, and how many sets reach it.**

```text
Input     Output
4 3       7 2
3 5 4 2
1 2
2 3
3 4
```

Parcels 1 and 3 give 7, and so do parcels 2 and 4. No other clash-free set is worth 7.

## Understand The Problem

- A set is allowed only if no listed pair is inside it.
- Values are positive, so a best set can never be extended.
- Both the value and the number of sets are needed.

> **Note:** There is no size limit on the truck, only the clashes.

## Coming Up With The Solution

### Example 1: a table for three parcels

Take a second half of parcels A, B, C worth 2, 3, 2, where A clashes with B. For the mask with only A the best is 2 in 1 way. For A and B it is 3 in 1 way. For all three, either skip C and get 3, or take C and add the best of A and B, giving 5 in 1 way: B and C. If A were worth 3, A with C and B with C would both give 5, and the count would be 2.

**Why this example?** It shows that the count of a mask is added from the smaller masks that reach the best value.

### Brute force

Go through all clash-free sets. With few clashes there are billions of them.

### Optimal

Split the parcels into two halves of 18. A clash-free set of the first half leaves a mask of second-half parcels that are still allowed. So for every mask we need the best clash-free value inside it, and its count. Take the highest parcel of the mask: either skip it, using the mask without it, or take it, using the mask without it and without its enemies. Both are smaller masks, so one pass fills the table. When both give the same value, add the counts. Then try every clash-free set of the first half, add its table entry, and add up the counts of the best totals.

## Writing The Solution

Read the input, call `bestTruck`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:godown-parcels-no-clash-value-run]]

The time complexity is O(2^(n/2)) and the extra space is O(2^(n/2)).

Common mistake: Keeping only one count on a tie, or storing a clash in one direction only.

**When one half only restricts the other, turn the restriction into a mask and prepare every answer in advance.**
