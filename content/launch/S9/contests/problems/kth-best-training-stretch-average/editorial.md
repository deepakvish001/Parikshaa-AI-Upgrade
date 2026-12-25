## Problem

**Find the average that stands at place k when all blocks of at least L days are ranked by average.**

```text
Input     Output
4 2 2     5.333333
4 8 2 6
```

There are six blocks of at least two days. Ranked, they start with 6 and then 16 / 3, so the answer for k = 2 is 5.333333333.

## Understand The Problem

- A block must be at least L days long, with no upper limit.
- Equal averages take separate places in the list.
- k can be close to 50 million.

> **Note:** We never need the list itself. We only need to know how many blocks are at or above a chosen value.

## Coming Up With The Solution

### Example 1: a three day history

Take scores 2, 7, 4 with L = 2 and x = 5. The new values are -3, 2, -1 and the prefix sums are 0, -3, -1, -2. Pairs at least two apart with the earlier not above the later: only (-3, -2). So one block reaches 5.

**Why this example?** It shows that the test compares prefix sums that are far enough apart, and ignores the short block.

### Brute force

Compute every block average and sort. With 10000 days there are about 50 million blocks, too much for memory and time.

### Optimal

The count of blocks with average at least x only falls as x grows, so binary search x between 0 and 1001. The k-th average is the largest x whose count is at least k. For a given x, subtract x from each score and form prefix sums P. The block after i up to j has average at least x exactly when P[j] >= P[i]. Move j from L to n, insert P[j - L] into an ordered structure and count entries not above P[j]. A sorted list, a Fenwick tree over sorted values or a merge count all work.

## Writing The Solution

Read the input, call `kthAverage`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kth-best-training-stretch-aver-run]]

The time complexity is O(n log n · log(V / ε)) and the extra space is O(n).

Common mistake: counting each distinct average once, or forgetting blocks longer than L.

**To find the k-th best of too many things, binary search the value and count.**
