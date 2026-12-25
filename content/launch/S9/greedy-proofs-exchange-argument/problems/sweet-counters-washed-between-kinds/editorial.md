## Problem

**Find the fewest counters for all orders when a counter needs washing before it changes kind.**

```text
Input     Output
4 5       2
0 10 1
2 12 1
13 20 1
15 18 2
```

Two orders overlap, so two counters are needed, and the later two orders fit on them.

## Understand The Problem

- `s`, `e` and `g` are the start, end and kind of an order.
- `c` matters only when the kind changes.
- An idle counter remembers only its last kind.

> **Note:** The orders come in any order, so sort them by start.

## Coming Up With The Solution

### Example 1: two free counters of one kind

Let `c` be 4. Counters of kind 1 become free at 6 and 8. A kind 1 order at 9 takes the one from 8. Then a kind 2 order at 10 can use the one from 6, washed since 10. Had the first order taken the one from 6, the other would be ready only at 12.

**Why this example?** It shows that even among counters of the same kind the choice matters.

### Brute force

Try every possible counter for every order. This is correct but grows exponentially, so it works only for about ten orders.

### Optimal

Go through the orders by start time. A counter idle for at least `c` minutes is as good as a clean one: put it in a common pool. A counter idle for less can serve only its own kind, so it is the least valuable and is used first. Among those, the newest one stays limited for the longest time, so it is the best one to use up. If neither exists, open a new counter. Two sorted lists, by start and by end, and one stack for each kind are enough.

## Writing The Solution

Read the input, call `fewestCounters`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sweet-counters-washed-between-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: taking the counter that became free first, as in a queue.

**Spend the resource that fewer future requests could use.**
