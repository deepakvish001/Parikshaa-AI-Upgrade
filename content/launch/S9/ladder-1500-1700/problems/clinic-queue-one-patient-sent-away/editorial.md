## Problem

**Remove one patient so that the doctor closes as early as possible.**

```text
Input   Output
4       14 3
0 4
1 9
12 3
12 1
```

Without patient 3 the doctor works 4 and 9 minutes from minute 0, then 1 minute for the last patient, and closes at 14. Other choices close at 16.

## Understand The Problem

- Patients keep their order.
- The doctor waits when nobody has arrived.
- On equal closing minutes the smallest patient number is printed.

> **Note:** The longest patient is not always the right one to send away.

## Coming Up With The Solution

### Example 1: an idle gap

Take patients (0, 50), (60, 1) and (61, 1). The doctor closes at 62. Without patient 1 he still closes at 62, because the others arrive late. Without patient 3 he closes at 61. So patient 3 is the answer, although patient 1 is far longer.

**Why this example?** An idle gap swallows any saving made before it.

### Brute force

Remove each patient and walk the queue again. With 50000 patients that is 2.5 billion steps.

### Optimal

Let `v[i]` be `a[i]` plus all durations from `i` to the end: the closing minute if the doctor has no break after patient `i` arrives. The real closing minute is the largest `v[i]`. Remove patient `j`. Every `v[i]` with `i < j` drops by `d[j]`, every `v[i]` with `i > j` stays, and `v[j]` disappears. So the answer for `j` is the larger of the prefix maximum minus `d[j]` and the suffix maximum. Try all `j` in one pass.

## Writing The Solution

Read the input, call `earliestClose`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:clinic-queue-one-patient-sent-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping `v[j]` minus `d[j]`. The removed patient never arrives, so nobody waits for him.

**Write the finish time as a maximum, and removals become prefix and suffix work.**
