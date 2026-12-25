## Problem

**Refuse as few ordinary bookings as possible so that the street never has more than k stalls.**

```text
Input    Output
4 2      1
1 10 0
2 4 0
3 6 1
5 8 0
```

When the committee stall arrives at time 3, both spots are taken. The stall that stays till 10 is the best one to refuse, and then nothing else overflows.

## Understand The Problem

- A stall that ends at `e` frees its spot for one starting at `e`.
- A booking with `c = 1` must stay.
- `-1` means the committee alone is too many at some time.

> **Note:** The one to refuse may be an earlier booking, not the one that just arrived.

## Coming Up With The Solution

### Example 1: a committee stall that arrives late

k = 1, stalls 1 to 10 ordinary, then committee stalls 2 to 3 and 4 to 5. At time 2 the long one is refused. Time 4 is then free, so the answer is 1.

**Why this example?** Refusing the newcomer is not even possible, and the old long stall blocks everything.

### Brute force

Try every set of ordinary bookings to refuse. That is 2^30000 sets.

### Optimal

Go by start time and keep the accepted stalls. The first overflow happens at some start s, and then one active ordinary stall must go, whatever the plan is. All active stalls cover every moment from s until they end. So the one that ends last covers everything the others cover and more; refusing it can only help later moments. Committee stalls are never candidates. If no ordinary stall is active at an overflow, the answer is -1. One min-heap of end times frees spots, and a max-heap of ordinary bookings finds the latest end.

## Writing The Solution

Read the input, call `fewestRefused`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:food-street-committee-stalls-s-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: refusing the newcomer or the longest booking instead of the one that ends last.

**When a moment is over capacity, give up the removable item that would block the future longest.**
