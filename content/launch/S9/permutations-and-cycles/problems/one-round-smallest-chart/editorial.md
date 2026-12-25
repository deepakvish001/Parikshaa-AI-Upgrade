## Problem

**Make one round with the fewest swaps and print the smallest such chart.**

```text
Input       Output
5           2 3 4 5 1
2 1 3 4 5
```

The rounds are `{1,2}`, `{3}`, `{4}`, `{5}`. Shelf 1 keeps 2. Shelf 2 is the last open shelf of its round, so it must take another number, and 3 is the smallest. The same happens at shelves 3 and 4.

## Understand The Problem

- A swap of two entries joins two rounds or cuts one.
- With `c` rounds, `c - 1` swaps are needed, so every swap must join.
- Lexicographic order looks at shelf 1 first.

> **Note:** After a shelf is fixed, later swaps can no longer change it.

## Coming Up With The Solution

### Example 1: an early improving swap

The chart 3 4 1 2 has rounds `{1,3}` and `{2,4}`, so one swap. At shelf 1 the number 2 of the other round is smaller than 3, so swap now: 2 4 1 3. This is one round, and nothing else is needed.

**Why this example?** Here the swap is not forced, yet taking it makes the very first entry smaller.

### Brute force

Build all charts reachable by `c - 1` joining swaps and pick the smallest. The number of charts explodes beyond about 7 shelves.

### Optimal

Go from shelf 1 to `n`. A swap at shelf `i` trades `p[i]` with a later shelf of another round, and it keeps the count of swaps right because it joins. Every round must still hold an unfixed shelf until all are joined. So if `i` is the last unfixed shelf of its round and other rounds exist, a swap is forced. Otherwise swap only when it lowers `p[i]`. In both cases the best number is the smallest unused number from another round. The unused numbers of a round are exactly those on its unfixed shelves. A union-find tracks the rounds, and a segment tree over numbers remembers whether a range holds one round or several, so the search skips ranges of your own round.

## Writing The Solution

Read the input, call `oneRound`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-round-smallest-chart-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: swapping only when forced, or choosing the next shelf instead of the smallest number.

**Fix positions from the left, and always leave every part a way to join the rest.**
