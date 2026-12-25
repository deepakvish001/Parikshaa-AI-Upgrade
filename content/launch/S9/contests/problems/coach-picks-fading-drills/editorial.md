## Problem

**Choose k drills and their order to get the most points.**

```text
Input   Output
4 2     21
10 1
12 9
9 0
3 2
```

In sample 1 the drill with d = 9 loses nothing when it goes first, and the drill with d = 0 loses nothing anywhere.

## Understand The Problem

- Exactly `k` drills run, even if some give negative points.
- The loss of a drill grows with the number of drills before it.
- The order is also your choice.

> **Note:** The order can be fixed before you know which drills are chosen. That turns one hard choice into two easy ones.

## Coming Up With The Solution

### Example 1: three drills, take two

Take drills (100, 0), (99, 50) and (98, 49) and k = 2. By falling d the order is (99, 50), (98, 49), (100, 0). The pair (99, 50) then (100, 0) gives 199. The other pairs give 99 + 49 = 148 and 98 + 100 = 198.

**Why this example?** The two biggest values are not the whole story, because the place matters.

### Brute force

Try every ordered choice of k drills. With 3000 drills this is far too many.

### Optimal

Let a run just before b. Swapping them changes the total by d of a minus d of b. So in a best evening d never grows. Sort by d, largest first. Then best[j] is the best total after taking j drills from the list, and a new drill extends it by v - d·(j-1). Update j from high to low, so a drill is used once.

## Writing The Solution

Read the input, call `bestTraining`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coach-picks-fading-drills-run]]

The time complexity is O(n log n + n · k) and the extra space is O(k).

Common mistake: picking the k largest values first and only then ordering them.

**Let a swap argument fix the order, then let a table do the choosing.**
