## Problem

**Find the area that lies under at least k sheets, when every sheet starts at the same corner.**

```text
Input   Output
3 2     11
5 2
3 4
4 3
```

Strip 0 to 3 has heights 2, 3 and 4, and the second largest is 3. Strip 3 to 4 has heights 2 and 3, so 2. Strip 4 to 5 has one sheet. The area is 9 + 2 = 11.

## Understand The Problem

- A sheet is given only by its far corner.
- A sheet reaches a strip if its x is at least the right edge of the strip.
- If k is more than n the answer is 0.

> **Note:** The answer can be close to 10^18, so use a 64-bit number.

## Coming Up With The Solution

### Example 1: a staircase

Take k = 2 and sheets (6, 1), (4, 5), (2, 8). From x = 6 to 4 only one sheet is there. From 4 to 2 the heights are 1 and 5, so the second largest is 1, area 2. From 2 to 0 the heights are 1, 5 and 8, so the second largest is 5, area 10. Total 12.

**Why this example?** The second largest height changes when a taller sheet joins, even though that sheet is not the answer itself.

### Brute force

For every strip, collect the heights of all sheets that reach it and sort them. With 40000 strips and 40000 sheets this is billions of steps.

### Optimal

Sweep from the largest x towards 0. Sheets only get added. In a strip, a height h is under at least k sheets exactly when k added sheets are that tall, so the covered height is the k-th largest. Keep the k largest heights in a min-heap, throw out the smallest when there are more, and add width times the top.

## Writing The Solution

Read the input, call `sheetArea`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:corner-sheets-with-enough-laye-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: keeping each height once. Two sheets of equal height are two layers.

**When things are only added, the k-th largest is just the top of a heap of size k.**
