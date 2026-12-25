## Problem

**Choose the order of passengers that needs the fewest coins at the start.**

```text
Input   Output
4       9
10 2
2 3
9 6
5 8
```

The pairs (2, 3) and (5, 8) add coins and come first. Then (9, 6) and (10, 2) remove them. The worst shortage is at the last one, and it is 9.

## Understand The Problem

- The coins go out before they come in.
- A passenger with `take` at least `give` never hurts later ones.
- The answer is the largest shortage met along the way.

> **Note:** The final balance is the same for every order; only the lowest point moves.

## Coming Up With The Solution

### Example 1: two who empty the drawer

Take (3, 1) and (100, 90). Serving (3, 1) first leaves us down 2, so the second needs 102. Serving (100, 90) first leaves us down 10, so the second needs 13 and the first 100. So 100 is enough.

**Why this example?** The passenger who loses fewer coins is not the one to call first.

### Brute force

Try all orders. Even 15 passengers give more than a million million orders.

### Optimal

Passengers who do not shrink the drawer go first, and among them the smallest `give` first, since the drawer only grows. After that the drawer only shrinks. Think of it backwards: it ends at a fixed amount and grows, so the same rule applies with `take`. So call losers by falling `take`. Swapping two neighbours against this order never lowers the need. Walk the order and keep the largest value of `give` minus the earned balance.

## Writing The Solution

Read the input, call `smallestFloat`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smallest-coin-float-with-queue-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting by `give` or by `give - take` for every passenger.

**Do the gains first by what they need, and the losses last by what they give back.**
