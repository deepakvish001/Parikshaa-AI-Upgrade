## Problem

**Choose as few volunteers as possible so that everyone else overlaps one of them.**

```text
Input   Output
5       2
1 3
2 8
5 6
7 9
10 11
```

The duty 1 to 3 ends first and is uncovered. Duties that start by 3 are 1 to 3 and 2 to 8, and 2 to 8 ends later. It covers three others; 10 to 11 needs its own captain.

## Understand The Problem

- Sharing one second is enough.
- A captain is one of the volunteers, not any moment.
- A captain covers himself.

> **Note:** This is not the same as choosing moments of time: one long captain can cover people who never meet each other.

## Coming Up With The Solution

### Example 1: a captain who is already covered

Duties 1 to 2, 2 to 6, 5 to 20 and 7 to 8. The first captain is 2 to 6. Duty 7 to 8 is open; 5 to 20 starts by 8 and ends latest, so it is chosen although 2 to 6 already covers it. Two captains.

**Why this example?** The best next captain may already be covered.

### Brute force

Try all sets of volunteers. That is 2^40000 sets.

### Optimal

Take the uncovered volunteer j that ends first. Some captain must overlap him, so that captain starts at or before r of j. Among all such volunteers pick the one that ends latest. It still overlaps j, because it ends at least as late as j does. Every uncovered volunteer ends at or after r of j, so any of them that another choice could reach, starting before that choice ends, also starts before this later end. So this choice is never worse. Then everyone who starts by the chosen end is covered. Two sorted lists and one pointer are enough.

## Writing The Solution

Read the input, call `fewestCaptains`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:garba-shifts-fewest-captains-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: allowing only uncovered volunteers as the next captain.

**For the first unmet interval, pick the helper that reaches furthest, even a covered one.**
