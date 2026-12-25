## Problem

**For each number of different baskets, how many pickers have that number?**

```text
Input     Output
4         1 2
ravi 1    2 1
meena 1
ravi 2
sonu 7
```

Two pickers have one basket and one picker has two, so the line for count 1 comes first.

## Understand The Problem

- A basket is the pair of picker and tag.
- The same pair on several lines is still one basket.

> **Note:** `uniq -c` sees only neighbouring lines, so its input must be sorted each time.

## Coming Up With The Solution

### Example 1: counting in two rounds

Take the log `p 4`, `q 4`, `p 4`, `p 6`, `r 1`, `r 2`. Removing repeated lines leaves `p 4`, `p 6`, `q 4`, `r 1`, `r 2`. Keeping the names gives `p, p, q, r, r`, and the first count says that `p` has 2, `q` has 1 and `r` has 2. Only the numbers 2, 1, 2 are kept. Sorted they are 1, 2, 2, and the second count says that one picker has 1 and two pickers have 2. So `2 2` is printed before `1 1`.

**Why this example?** it has a repeated scan and a tag used by two pickers.

### Brute force

For every picker, search the whole log for his lines, and then repeat the search for every count. With thousands of pickers this reads the log thousands of times.

### Optimal

`sort -u` removes repeated scans and puts the lines of one picker together. `cut` keeps the name and `uniq -c` counts it. The names are no longer needed, so `awk` keeps the number. These numbers are in name order, so they are sorted again before the second `uniq -c`. At last the columns are swapped and sorted with one numeric key each.

## Writing The Solution

Read the input, call `tally`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Forgetting the sort before the second `uniq -c` prints the same count on several lines.

**Every round of counting needs its own sort.**
