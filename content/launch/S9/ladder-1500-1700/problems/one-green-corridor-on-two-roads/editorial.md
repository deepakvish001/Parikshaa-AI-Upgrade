## Problem

**Find the fastest trip when two back-to-back roads may cost only the longer one.**

```text
Input    Output
4 4      10
1 2 5
2 3 8
3 4 2
1 4 20
```

The route 1, 2, 3, 4 takes 15. The corridor on the roads of 5 and 8 minutes makes the pair 8, so the trip takes 10. On the roads of 8 and 2 it would give 13.

## Understand The Problem

- The corridor is used at most once.
- Its two roads are driven one after the other.
- Times can pass 32 bits.

> **Note:** The best route with the corridor may differ from the shortest route without it.

## Coming Up With The Solution

### Example 1: a slow route wins

From 1 to 4 one route has roads of 1 and 20, and another has 12 and 12. Without the corridor they take 21 and 24. With it they take 20 and 12. So the answer is 12.

**Why this example?** The route that was worse becomes much better, so fixing the shortest route first is wrong.

### Brute force

Try every pair of roads at every junction. A junction with 40000 roads alone has more than a billion pairs.

### Optimal

Run Dijkstra from 1 and from n. A corridor over `a`, `x`, `b` costs `from1[a] + max(w1, w2) + fromN[b]`, because the rest of the trip should be shortest. Fix the middle junction `x` and sort its roads by length. Walk them in order and treat the current road as the longer one. The other road is the current one or an earlier one, so keep the smallest `from1` and the smallest `fromN` seen. Try the current road as the second road and as the first. Compare with the trip without a corridor.

## Writing The Solution

Read the input, call `fastestRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-green-corridor-on-two-road-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: remembering only one best way into a junction for the first corridor road. A dearer arrival over a longer road can save more.

**When a cost is a maximum, sort and let the current item be the maximum.**
