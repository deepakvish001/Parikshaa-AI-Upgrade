## Problem

**Choose the cooking order so that the largest single fine is as small as possible.**

```text
Input   Output
2       2
3 3 1
2 4 5
```

Starting with order 1 makes order 2 late by 1 minute, a fine of 5. Starting with order 2 makes order 1 late by 2 minutes, a fine of 2.

## Understand The Problem

- Fines are not added; only the largest one counts.
- Each order has its own rate `w`.
- A started order is finished before the next one.

> **Note:** Neither the earliest promise first nor the dearest rate first is correct here.

## Coming Up With The Solution

### Example 1: a cheap order with an early promise

Orders (t 4, d 4, w 1) and (t 4, d 5, w 10). Cheap first gives 10 × 3 = 30. Dear first gives 1 × 4 = 4. The answer is 4.

**Why this example?** The order promised earlier should wait, because being late with it costs little.

### Brute force

Try all orders. With 20000 orders this is impossible.

### Optimal

Ask a yes or no question: can every fine be at most F? For order i this means C − d is at most F / w, so it must be ready by d + floor(F / w). Now only deadlines remain. With deadlines, cooking the earliest deadline first is best: if two neighbours are in the wrong order, swapping them keeps both on time, because the later one of the pair then ends where the earlier ended and had the larger deadline. So sort and check the running sum. If F works, any larger F works too, so binary search F from 0 to the largest rate times the total time.

## Writing The Solution

Read the input, call `smallestWorstFine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sweet-orders-single-worst-fine-run]]

The time complexity is O(n log n · log F) and the extra space is O(n).

Common mistake: using a small upper bound such as 10^9 for F.

**A largest cost to minimise often becomes a set of deadlines once you guess its value.**
