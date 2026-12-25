## Problem

**Build a tree whose longest path has `d` cables and which has exactly `l` leaves, or say it is impossible.**

```text
Input   Output
9 4 5   1 2
        2 3
        3 4
        4 5
        3 6
        6 7
        3 8
        3 9
```

With d = 4 the line 1-2-3-4-5 uses 5 rooms and gives 2 end rooms. The other 4 rooms form 3 branches on room 3, which gives 5 end rooms.

## Understand The Problem

- A call of length `d` means some two rooms are `d` cables apart and none are farther.
- An end room has one cable.
- The network is a tree.

> **Note:** Every tree with a longest path of d cables contains such a line, and the line already has 2 end rooms.

## Coming Up With The Solution

### Example 1: branches of different length

Take n = 10, d = 4 and l = 4. The line uses 5 rooms and 5 are left for 2 branches. Each may hold 2 rooms, so only 4 fit. The answer is -1.

**Why this example?** It shows that spare rooms can be too many, not only too few.

### Brute force

Try every tree on n rooms. Their number grows like n to the power n - 2, so it only works for tiny n.

### Optimal

A branch hanging on a middle room of the line can be at most d/2 rooms long, or some call gets longer than d. The middle room allows the longest branches, so hang all of them there. There are l - 2 branches, each with 1 to d/2 rooms. So it is possible exactly when the n - d - 1 spare rooms lie between l - 2 and (l - 2) times d/2.

## Writing The Solution

Read the input, call `buildNetwork`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hospital-intercom-network-by-d-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: letting a branch be as long as the whole line, or forgetting that each branch needs at least one room.

**Fix the longest path first, then ask how much can hang on it.**
