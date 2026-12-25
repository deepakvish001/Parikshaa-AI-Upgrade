## Problem

**Sum, over all groups that keep their order, the number of players seen from the left or from the right.**

```text
Input     Output
4         29
3 1 4 2
```

In `3 1 4 2` only the player of height 1 can be hidden from both sides: he needs 3 to leave for the left camera, or 4 and 2 to leave for the right one.

## Understand The Problem

- `h[i]` is the height of the player at position `i`.
- A group is any set of positions; the players keep their order.
- Somebody of equal height blocks the view too.

> **Note:** There are `2^n` groups, so we turn the sum around: for each player count the groups in which he is seen.

## Coming Up With The Solution

### Example 1: three players with a tie

Take heights `2 2 1`. The first player has no blocker on the left, so all 4 of his groups count. The second is blocked on the left by the first and has no blocker on the right, so again 4. The third is the last one, so 4. The sum is 12.

**Why this example?** The equal pair shows that a tie blocks one camera while the other one can still see.

### Brute force

Build all groups and check every player of each. That is about `2^n` times `n^2` steps, hopeless already for 30 players.

### Optimal

Let `gl` and `gr` be the numbers of players at least as tall on the left and on the right. The left camera sees him when all `gl` leave: `2^(n-1-gl)` groups. The right one in `2^(n-1-gr)` groups. Both do in `2^(n-1-gl-gr)` groups. Add the first two and subtract the third. A Fenwick tree over heights gives `gl` in one pass and `gr` in a pass from the right.

## Writing The Solution

Read the input, call `seenTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:seen-from-either-end-over-all-run]]

The time complexity is O(n log V), V is the largest height and the extra space is O(n + V).

Common mistake: counting a player twice when both cameras see him, or letting an equal height be seen over.

**A sum over all groups is often a sum over elements of how many groups like that element.**
