## Problem

**Find the fewest minutes to check every passenger except at most one.**

```text
Input       Output
4 10        6
12 1 14 9
```

The coaches in order are 1, 9, 12, 14 and the checker is in coach 10. Without coach 1 he needs 6 minutes. Without coach 14 he would need 13 minutes. So the answer is 6.

## Understand The Problem

- `s` is the start coach, and `coach` lists one entry for each passenger.
- Moving one coach costs one minute.
- One passenger may be left out, not one whole coach.

> **Note:** To visit everything from `lo` to `hi`, go to the nearer end first and then cross to the other.

## Coming Up With The Solution

### Example 1: the farthest is not the answer

Start at 10 with coaches 1, 2, 11, 18. The farthest is coach 1. Without it the range 2 to 18 costs 24. Without coach 18 the range 1 to 11 costs 11, which is much better.

**Why this example?** It shows that the distance from the start alone does not decide whom to skip.

### Brute force

Skip each passenger in turn and work out the range of the rest again. With 80000 passengers that is billions of steps.

### Optimal

The walk depends only on the lowest and highest coach left: `hi - lo` plus the distance from `s` to the nearer of the two. Skipping a passenger between them changes nothing. So skip the lowest or the highest one. In one scan keep the two smallest and two largest values, counting repeats, then take the cheaper of the two ranges.

## Writing The Solution

Read the input, call `fastestCheck`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ticket-checker-may-skip-one-run]]

The time complexity is O(m) and the extra space is O(m).

Common mistake: removing repeated coaches first, so that two passengers in the end coach are both skipped.

**When only the ends matter, only an end is worth removing.**
