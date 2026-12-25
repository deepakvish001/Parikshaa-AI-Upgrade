## Problem

**Build as few booths as possible so that each station has one within its own limit.**

```text
Input         Output
6 1           1
3 2 3 2 3 0
2
1 2
1 3
1 4
3 5
5 6
```

Station 6 forces a booth there. The old booth at station 2 is within reach of stations 1, 2 and 4, so nothing else is needed.

## Understand The Problem

- Each station has its own limit `d_i`.
- Built booths are free and cannot be moved.
- A path may go up and then down, so a booth in one branch can serve another.

> **Note:** Because limits differ, the most urgent station is not always the deepest one.

## Coming Up With The Solution

### Example 1: two branches meeting

Station 1 has children 2 and 3. Station 2 has a booth, and station 3 has limit 2 while station 1 has limit 1. At station 1 the booth is 1 away and the need is min(1, 2 - 1) = 1, so it is served and nothing is built.

**Why this example?** The booth and the waiting station sit in different branches, which a one-branch greedy misses.

### Brute force

Try sets of new booths from small to large. With ten stations it is instant, and a random tree generator then finds the rare mistakes of a greedy.

### Optimal

Root the tree and go from the leaves up. A booth is best built as high as possible, so build only when some waiting limit reaches 0. Keep only the tightest limit: a booth that satisfies it also satisfies the others waiting there. Also keep the nearest booth in the subtree, which may serve the need.

## Writing The Solution

Read the input, call `fewestBooths`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:water-booths-within-own-reach-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: checking the need against booths of one child only.

**Carry up two numbers, the tightest need and the nearest help, and act only at the last moment.**
