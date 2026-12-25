## Problem

**Find the first minute that belongs to both timetables, not earlier than either start.**

```text
Input      Output
1          31
3 4 10 7
```

The crew starts at 10, so the tanker visits from 11 on are tried. The sixth of them, minute 31, is 21 minutes after 10, a multiple of 7.

## Understand The Problem

- A minute counts only if it is at least `s1` and at least `s2`.
- The periods are at most 1000, while the starts are huge.
- There may be no common minute at all.

> **Note:** The large starts rule out walking from the earlier one. Jump there with a division.

## Coming Up With The Solution

### Example 1: a late crew

Take s1 = 1, p1 = 3, s2 = 10, p2 = 5. The first tanker visit from 10 on is 10, and 10 - 10 is divisible by 5, so the answer is 10. With s2 = 11 the visits 13 and 16 give remainders 2 and 0, so it is 16.

**Why this example?** It shows the jump to the start and the short search after it.

### Brute force

Test every minute for p1 · p2 minutes after the later start. That is a million steps for each station, too slow here, but right for small periods.

### Optimal

Let `start = max(s1, s2)`. Round up to the first tanker visit at or after it. Then try p2 visits. After p2 jumps of p1 the remainder by p2 is back where it began, so nothing new can appear.

## Writing The Solution

Read the input, call `firstTogether`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tanker-and-cleaners-same-minut-run]]

The time complexity is O(p2) per station and the extra space is O(1).

Common mistake: forgetting that the answer cannot come before the later start.

**With a small period, the search for a common term is short: at most one round of the other period.**
