## Problem

**Find who wins when two captains join groups of the same parity in turns.**

```text
Input       Output
3           Meher
3           Aman
1 3 2       Meher
2
2 4
5
1 1 1 1 2
```

In the first game there are 2 odd groups and 1 even group. At the end only one even group is left, so 2 moves are made and Meher wins.

## Understand The Problem

- Two odd sizes add to an even size, and two even sizes add to an even size.
- Each move makes one group less.
- The game stops only when no two groups share a parity.

> **Note:** The order of moves can differ a lot, but the number of moves cannot.

## Coming Up With The Solution

### Example 1: odd groups turn into an even one

Take 3, 5, 7, 9. Join 3 and 5 into 8, then 7 and 9 into 16, then 8 and 16 into 24. That is 3 moves, so Aman wins. Any other order also gives 3.

**Why this example?** There is no even group at the start, yet one is left at the end.

### Brute force

Search all moves and remember solved sets of sizes. The number of sets grows far too fast.

### Optimal

A move takes two odd groups and makes one even group, or takes two even groups and makes one. So the number of odd groups drops by 0 or 2 and keeps its parity: odd mod 2 are left. An even group remains if there was one, or if two odds can be joined. Moves are n minus the groups left. If that number is odd, Aman wins.

## Writing The Solution

Read the input, call `winner`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:join-groups-of-same-parity-run]]

The time complexity is O(total n) and the extra space is O(n).

Common mistake: saying that everything ends in one group, so n - 1 moves.

**When every finished game has the same length, only its parity matters.**
