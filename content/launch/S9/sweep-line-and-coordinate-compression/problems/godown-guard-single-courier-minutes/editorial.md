## Problem

**Find the total time during which exactly one courier is inside.**

```text
Input   Output
3       9
1 6
4 9
12 15
```

The first two visits overlap from 4 to 6, so those 2 minutes do not count. The rest of them gives 3 and 3, and the third visit gives 3 more.

## Understand The Problem

- A visit `l_i r_i` covers the time from `l_i` to `r_i`.
- The printed number is a length in minutes, not a count of couriers.
- Visits come in any order.

> **Note:** A leave and an entry at the same minute make a gap of length zero, so their order does not change the answer.

## Coming Up With The Solution

### Example 1: a long visit with two short ones

Take visits (0, 10), (2, 4) and (3, 6). The moments are 0, 2, 3, 4, 6, 10 and the counts in the gaps are 1, 2, 3, 2, 1. Only the first and last gaps have count 1: 2 + 4 = 6.

**Why this example?** Three visits meet in one place, so simple formulas with pairs go wrong here.

### Brute force

Cut the timeline at every entry and leave minute. For each gap, check all visits and count the covering ones. With 40000 visits this is about 3 billion checks, too slow.

### Optimal

The count of couriers changes only at entry and leave minutes. Record `+1` at each entry and `-1` at each leave, and sort by minute. Walk the list: the count you carry is the count for the whole gap before the current moment. If it is 1, add the gap. Then apply the change.

## Writing The Solution

Read the input, call `watchMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:godown-guard-single-courier-mi-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: subtracting overlaps pair by pair. Three couriers together make the same minute get removed more than once.

**Between two neighbouring events nothing changes, so judge each gap once.**
