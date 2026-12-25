## Problem

**Count the different rows you can get by sorting at most one block.**

```text
Input     Output
4         6
4 2 3 1
```

For 4 2 3 1 the changed pairs of first and last place are (1,2), (1,3), (1,4), (2,4) and (3,4). With the untouched row that is 6.

## Understand The Problem

- A block that is already in order changes nothing.
- Different blocks can give the same row, so counting blocks is wrong.
- Equal weights cannot be told apart.

> **Note:** The first and the last changed place describe a changed row completely.

## Coming Up With The Solution

### Example 1: one light parcel in the middle

Take 2 3 1 4. Place 1 can be a first changed place, because 1 comes later and is smaller than 2. With last place 3 the row is 1 2 3 4. Place 2 as first also works with last place 3: 2 1 3 4. Nothing ends at place 4, since 4 is the largest. There are 3 rows with the untouched one.

**Why this example?** It shows that a block reaching place 4 gives nothing new.

### Brute force

Sort every block and keep the rows in a set. There are about 5 * 10^9 blocks, and each row is long.

### Optimal

Let `l` and `r` be the first and last changed places. Sorting just `l..r` gives the same row, so every pair gives exactly one row. Place `l` changes only if a smaller weight stands after it up to `r`. So `r` is at or after the next smaller weight of `l`. In the same way `l` is at or before the previous larger weight of `r`. Find both with stacks. Walk `r` from left to right, add each `l` to a Fenwick tree when its next smaller weight appears, and count those up to the previous larger place. Add 1.

## Writing The Solution

Read the input, call `countRows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sort-one-block-of-parcels-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: comparing only `a[l]` with `a[r]`; a value between them can move an end.

**Count results, not operations: give every result one name.**
