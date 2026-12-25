## Problem

**Count the pairs of couriers from different companies who are inside together.**

```text
Input   Output
4       3
1 5 1
2 6 2
4 8 1
7 9 3
```

Courier 2 enters and finds courier 1, a rival. Courier 3 finds couriers 1 and 2, and only 2 is a rival. Courier 4 finds courier 3, a rival. That makes 3.

## Understand The Problem

- `c_i` is only a company number; its size has no meaning.
- A pair is counted once, however long the two are together.
- Visits that only touch do not meet.

> **Note:** Couriers who enter at the same minute do meet, and the sweep counts such a pair once, at the second one handled.

## Coming Up With The Solution

### Example 1: a company that comes back

Take (0, 2, company 1), (1, 5, company 2) and (3, 6, company 1). At minute 1 the courier of company 2 finds one rival. At minute 2 the first courier leaves. At minute 3 company 1 finds one courier of company 2. The answer is 2.

**Why this example?** Company 1 leaves and returns, so its count must go down and up again.

### Brute force

Check every pair for a different company and shared time. With 40000 couriers that is about 800 million pairs.

### Optimal

Each meeting pair is seen exactly when the later one enters, since the earlier one is still inside then. So at an entry, the new pairs are all couriers inside minus those of the same company. Keep one total and one counter for each company. Sort the events with leaves first at equal minutes, so a courier at the door is not counted.

## Writing The Solution

Read the input, call `rivalPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rival-company-couriers-who-met-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: keeping only the total and trying to remove same-company pairs at the end by their sizes. Couriers of a company need not be there at the same time.

**Count each pair once, at the moment it is born.**
