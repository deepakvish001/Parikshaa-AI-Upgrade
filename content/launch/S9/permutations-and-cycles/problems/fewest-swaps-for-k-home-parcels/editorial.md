## Problem

**Find the fewest swaps after which at least k parcels are on their own shelves.**

```text
Input               Output
9 4                 2
2 1 4 3 6 7 8 9 5
```

The rings have lengths 2, 2 and 5. The two short rings cost one swap each and give two parcels each, so 2 swaps reach 4 parcels.

## Understand The Problem

- `p[i]` is where the parcel of shelf `i` belongs.
- Parcels with `p[i] = i` are home before any swap.
- More than k parcels at the end is fine.

> **Note:** We do not have to sort everything, so which rings we open matters.

## Coming Up With The Solution

### Example 1: parts of rings

Take rings of length 3 and 4, nothing home, k = 5. Finish the ring of 3 with 2 swaps: 3 parcels home. Two more are needed from the ring of 4: 2 swaps. The total is 4 swaps.

**Why this example?** It shows both kinds of cost: a whole ring is cheaper by one, a part is not.

### Brute force

Try all swaps level by level until k parcels are home. The number of arrangements grows like n!, so it works only for tiny n.

### Optimal

Arrows from shelf to right shelf split the permutation into rings. One swap can split a ring and send one parcel home; on a ring of 2 it sends both. So s swaps can bring at most s parcels home, plus one more for every ring finished. A ring of length L is finished with L-1 swaps and gives L parcels. To finish as many rings as possible, take the shortest first. When the next ring is longer than what is still needed, spend exactly that many swaps. Counting rings by length avoids sorting.

## Writing The Solution

Read the input, call `minSwaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-swaps-for-k-home-parcel-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: starting with the longest ring because it holds the most wrong parcels.

**Each finished ring is one free parcel, so finish small rings first.**
