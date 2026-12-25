## Problem

**How do you print each different route and stop pair once, in route order?**

```text
Input          Output
4              12,lake
T1,12,market   12,market
T2,15,depot    15,depot
T3,12,market   pairs: 3
T4,12,lake
```

The four tickets give `12,market`, `15,depot`, `12,market` and `12,lake`. One pair repeats, so three pairs remain, route 12 before route 15 and `lake` before `market`.

## Understand The Problem

- The ticket number is different on every line, so it must be removed first.
- Route is compared as a number, stop name as text.

> **Note:** two lines are the same pair only when both the route and the stop match.

## Coming Up With The Solution

### Example 1: a short roll

Take `T1,30,park`, `T2,4,park` and `T3,30,park`. After cutting we have `30,park`, `4,park`, `30,park`. By route number 4 comes first. The two lines for route 30 are equal, so one is dropped.

**Why this example?** it has a repeat, and routes where text order would be wrong.

### Brute force

A loop could keep a list of pairs seen and check every new ticket against it. With thousands of tickets and pairs that is a lot of checking, and the list still has to be sorted.

### Optimal

`cut -d, -f2,3` keeps the second and third field. `sort -t, -k1,1n -k2,2` orders by route as a number, then by stop. With `-u`, `sort` prints one line of every group whose keys are equal. Both keys are given, so a line is dropped only when the whole pair repeats.

## Writing The Solution

Read the input, call `used_stops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: writing `sort -t, -k1,1n -u`, which keeps only one stop for every route.

**With `-u`, the keys decide what "the same" means.**
