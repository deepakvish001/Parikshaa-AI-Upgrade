## Problem

**Find the smallest shelf with a winning first move and the number of crates to move.**

```text
Input     Output
4 1       3 1
5 1 7 2
```

With d = 1 the shelves 2 and 4 count, with XOR 3. Shelf 3 can add 1 crate to shelf 2, making the XOR 0, while shelf 2 itself cannot reach it.

## Understand The Problem

- Crates move only toward the door, by exactly `d` shelves.
- Shelf `i` is `(i - 1) / d` jumps from the door, rounded down.
- A move may add crates to a shelf that matters or take them from one.

> **Note:** Not every pile matters here, which is where plain Nim goes wrong.

## Coming Up With The Solution

### Example 1: one copy move

Take d = 1 and shelves 0, 3, 3. Shelf 2 is one jump away, shelf 3 two jumps. If the other loader moves 2 crates from shelf 3 to shelf 2, you move the same 2 crates on to shelf 1, and shelf 2 is 3 again.

**Why this example?** It shows that crates on even shelves can always be answered and change nothing.

### Brute force

Search every arrangement of crates with memory. The number of arrangements explodes after a handful of crates.

### Optimal

A move from an even shelf can be copied, so those shelves are a harmless reserve. The odd shelves behave like Nim piles: XOR them into `X`. If `X` is 0 there is no winning move. Otherwise walk the shelves upwards: an odd shelf needs `a[i] - (a[i] XOR X)` crates moved; an even shelf needs `(a[i-d] XOR X) - a[i-d]` crates. The first count between 1 and `a[i]` wins.

## Writing The Solution

Read the input, call `winningShift`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stairs-to-loading-door-crates-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: using the parity of the shelf number when d is larger than 1, or ignoring moves from even shelves.

**Find which piles truly matter before you XOR.**
