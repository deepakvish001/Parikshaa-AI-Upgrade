## Problem

**For each blood bank find the shortest time to any other blood bank.**

```text
Input    Output
5 5 3    9 6 6
1 2 4
2 3 3
3 4 2
4 5 6
1 5 20
1 4 5
```

Bank 1 is 9 from bank 4. Banks 4 and 5 share a road of 6 minutes. So the answers are 9, 6 and 6.

## Understand The Problem

- Roads work both ways.
- Banks are at different crossings.
- A bank in a part of the city with no other bank gets -1.

> **Note:** Road times are positive, and sums may pass 32 bits.

## Coming Up With The Solution

### Example 1: a road in the middle

Banks stand at both ends of a line with roads 1, 1, 5, 1, 1. One search gives distances 0, 1, 2, 2, 1, 0. The road of length 5 joins the two areas, so the candidate is 2 + 5 + 2 = 9. Both banks get 9.

**Why this example?** The deciding road touches neither bank, so looking only near banks is not enough.

### Brute force

One shortest-path search per bank. With thousands of banks this repeats the same ground again and again.

### Optimal

Put all banks into one Dijkstra with distance 0 and let every crossing remember which bank reached it first. Now take the shortest path from a bank to its nearest partner. Somewhere it steps from the bank's own area into another one, along a road `u`, `v`. There `dist[u] + w + dist[v]` is no longer than the path, and it is a real route to another bank. So the minimum over all such roads is exactly right. Check every road once and give the value to both owners.

## Writing The Solution

Read the input, call `nearestPartner`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:nearest-other-blood-bank-for-e-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: giving the candidate to only one of the two owners.

**One search from all sources, then look at the borders between their areas.**
