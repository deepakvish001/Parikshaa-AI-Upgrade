## Problem

**Find the fewest paid single carries needed, when pairs of opposite carries are free.**

```text
Input       Output
5           2
2 0 1 0 0
0 0 1 1 1
```

The weighted sum goes from 2 to 9, a gap of 7 that is 2 modulo 5, so two paid carries are needed. Both totals are 3 bags.

## Understand The Problem

- Bags are never created or lost, so the totals of a and b must match.
- A team move uses two different bags, one each way.
- The ring means coach n and coach 1 are neighbours.

> **Note:** Count coaches from 0 and give every bag the number of its coach. Add these numbers and keep only the remainder by n.

## Coming Up With The Solution

### Example 1: a ring of four coaches

Ring of 4, a = 1 1 0 0, b = 0 0 1 1. The sum goes from 0+1 = 1 to 2+3 = 5. The gap is 4, which is 0 modulo 4. A team can do it free: the bag in coach 2 walks clockwise while the bag in coach 1 walks anticlockwise to coach 4.

**Why this example?** The plain sum changed, but its remainder did not. The step from coach 1 to coach 4 is why the remainder is needed.

### Brute force

Search all arrangements of the bags. With many bags and coaches their number is far beyond any computer.

### Optimal

A team move adds 1 and subtracts 1, so `S = Σ i·a[i] mod n` stays. With the totals equal, two arrangements with equal S can be turned into each other: gather every bag but one into the first coach, using that one bag as the partner. Each paid carry changes S by ±1. So if d is the gap modulo n, the cost is `min(d, n − d)`; different totals give −1.

## Writing The Solution

Read the input, call `soloCarries`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-coolies-opposite-carry-run]]

The time complexity is O(n) and the extra space is O(1) besides the input.

Common mistake: forgetting to go round the other way, or computing Σ i·(b−a) in a 32-bit integer.

**A weighted sum modulo n catches what a plain total misses.**
