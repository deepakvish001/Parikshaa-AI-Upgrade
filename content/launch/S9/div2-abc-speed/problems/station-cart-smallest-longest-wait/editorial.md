## Problem

**Plan the cart trips so the longest wait is as small as possible.**

```text
Input     Output
4 2 10    10
0 5 5 5
```

Waiting until minute 5 for the first trip gives waits of at most 10.

## Understand The Problem

- Trips carry at most `c` passengers, in arrival order without loss.
- The cart needs `d` minutes to come back.
- Waiting at the gate is free for the cart but not for the passengers.

> **Note:** Leaving at once is not always right, and filling every trip is not either.

## Coming Up With The Solution

### Example 1: a fixed wait

c = 2, d = 10, times 0, 1, 1. Try W = 9. Send passenger 1 at minute 0, then the other two at minute 10, waits 9. So W = 9 works. With W = 8 the second trip cannot start before minute 9, and then the waits are not all within 8.

**Why this example?** It shows how one value of W is checked.

### Brute force

Try every way to cut the queue into trips. That is 2^(n-1) ways.

### Optimal

If waits of W work, larger W works too, so binary search W from 0 to n·d. Riders go in arrival order. Let leave[j] be the earliest minute of the last departure when the first j passengers are gone; earlier is always better. If the last trip takes i+1 to j, it leaves at max(leave[i] + d, t[j]) and needs that to be at most t[i+1] + W, with j - i ≤ c. The valid starts form a window that only moves right, so a deque keeps the smallest leave[i].

## Writing The Solution

Read the input, call `smallestWait`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:station-cart-smallest-longest-run]]

The time complexity is O(n log(n·d)) and the extra space is O(n).

Common mistake: filling each trip as much as the deadline allows. A later departure delays every trip after it.

**Search the answer, then make each prefix finish as early as it can.**
