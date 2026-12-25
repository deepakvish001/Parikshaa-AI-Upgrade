## Problem

**Find the peak of loads that rise and then fall, with at most 29 readings for up to a million shelves.**

```text
Input        Output
10 7 5 9 3   7 2000000000
```

The loads climb until shelf 7 and drop after it, so the answer is shelf 7 with its load.

## Understand The Problem

- A single reading says nothing; only comparing two readings does.
- If the left of two probes is smaller, the peak is to its right.
- Otherwise, including equal loads, the peak is left of the right probe.

> **Note:** Comparing neighbours halves the range but costs two readings: about 40 here, too many.

## Coming Up With The Solution

### Example 1: seven shelves

Take `n = 7` with loads 1, 3, 5, 9, 8, 6, 4. The range is just inside 0 and 8. Read shelves 3 and 5: 5 is less than 8, so drop everything up to 3. Shelf 5 is reused, and only shelf 6 is new: 8 beats 6, so drop from 6 on. Now read shelf 4: 9 beats 8. The answer is shelf 4.

**Why this example?** It shows the old reading landing exactly where the next step needs it.

### Brute force

Walk from shelf 1 while the load grows. That can take a million readings.

### Optimal

Take Fibonacci numbers until one, `F(k)`, is at least `n + 1`. The peak lies strictly between `lo = 0` and `lo + F(k)`. Probe at `lo + F(k-2)` and `lo + F(k-1)`. Cut off the losing end, and the range has length `F(k-1)`. Because `F(k) = F(k-1) + F(k-2)`, the surviving probe is already one of the two points needed for the shorter range. So every step costs one reading. Positions beyond `n` get a made-up load that keeps falling, without asking. For a million shelves this is 29 readings.

## Writing The Solution

Read the input, call `heaviestShelf`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:heaviest-shelf-twenty-nine-rea-run]]

The time complexity is O(log n), at most 29 questions and the extra space is O(log n).

Common mistake: asking the surviving probe again, which almost doubles the count.

**When each question is costly, place the probes so that old answers stay useful.**
