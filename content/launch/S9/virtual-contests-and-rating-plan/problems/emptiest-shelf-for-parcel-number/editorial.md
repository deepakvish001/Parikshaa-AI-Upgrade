## Problem

**For each parcel number t, find the shelf that receives it when parcels always go to the emptiest shelf.**

```text
Input   Output
3 3     2 2 3
3 1 2
1 2 3
```

Shelf 2 is alone at height 1 and takes parcel 1. Then shelves 2 and 3 share height 2 and take turns.

## Understand The Problem

- `a[i]` is the starting height; `t` counts only new parcels.
- Ties go to the smaller shelf number.
- `t` is up to 10^12, so parcels cannot be placed one at a time.

> **Note:** Each question is separate, so the questions may be answered in any order.

## Coming Up With The Solution

### Example 1: a tall shelf with a small number

Heights are 2 and 0. Parcels 1 and 2 both go to shelf 2, raising it to 2. From parcel 3 the shelves take turns: 1, 2, 1, 2.

**Why this example?** The turns go by shelf number, even though shelf 2 started lower.

### Brute force

Keep a heap and place every parcel: with t near 10^12 it never finishes. Searching each answer by summing over all shelves is correct, but costs about q × n × 40 = 36 billion steps.

### Optimal

Sort the shelves by height. To bring the m lowest up to the next height needs a known number of parcels, a prefix sum that only grows. A binary search finds the m shelves that take part in parcel t. After they are level they take turns by number, so the turn is the remaining count mod m. Sort the questions by m, add shelf numbers to a Fenwick tree as m grows, and take the k-th smallest.

## Writing The Solution

Read the input, call `shelfOf`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:emptiest-shelf-for-parcel-numb-run]]

The time complexity is O((n + q) log(n + q)) and the extra space is O(n + q).

Common mistake: Taking turns in sorted height order instead of shelf number order.

**Jump over whole stages, then solve one round with a remainder.**
