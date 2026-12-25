## Problem

**Find the fewest parcels that weigh exactly `t` grams.**

```text
Input       Output
5 10        2
2 3 5 8 4
```

The parcels 2 and 8 make 10. One parcel alone cannot, so the answer is 2.

## Understand The Problem

- There are only up to 34 parcels, but the weights are huge, so a table indexed by weight is impossible.
- Each parcel is used at most once.
- When the weight cannot be made, the answer is `-1`.

> **Note:** Count parcels, not only whether the weight is possible.

## Coming Up With The Solution

### Example 1: two halves of two parcels

Take parcels 6, 1, 4, 3 and `t = 7`. The first half 6, 1 has sets with weights 0, 1, 6, 7. The second half 4, 3 has 0, 3, 4, 7. The matches are 0+7 with two parcels (4 and 3), 7+0 with two parcels (6 and 1), and 1+... needs 6, which the right half does not have. The answer is 2.

**Why this example?** It shows that the same total can come from different splits, and every match must compare its count.

### Brute force

Try all sets. With 34 parcels that is about 17 billion sets, far too slow.

### Optimal

Each set is a part from the first half plus a part from the second half. A half of 17 parcels has only 131072 sets. List the sets of both halves in order of weight. For each right set, the left part must weigh `t` minus its weight. Among left sets with that weight only the one with the fewest parcels matters. Storing `weight * 64 + count` as one number sorts by weight first and count second, so the first match is the best.

## Writing The Solution

Read the input, call `fewestParcels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-parcels-for-exact-weigh-run]]

The time complexity is O(2^(n/2) · n) and the extra space is O(2^(n/2)).

Common mistake: Keeping any count for a repeated weight, or stopping at the first match instead of the smallest total.

**When a table by weight is too big, split the items and match the two halves.**
