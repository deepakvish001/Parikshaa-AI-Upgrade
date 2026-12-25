## Problem

**Find the fraction m / n with the smallest n that rounds to the shown rate.**

```text
Input   Output
1       19 7
2 37
```

For rate 0.37 the range is from 0.365 to 0.375. The first fraction that lands in it is 7 / 19.

## Understand The Problem

- The lower end belongs to the range and the upper end does not.
- The answer for rate 0 is 0 out of 1.
- There are many reports, so each must be quick.

> **Note:** All numbers stay whole. A float would not tell which side of an end a fraction is on.

## Coming Up With The Solution

### Example 1: the range for 0.3 with one place

The range is 5/20 up to 7/20. No whole number fits. The whole part is 0, so turn it over: more than 20/7 and at most 20/5. The number 3 fits, so the answer turns back into 1/3, that is 1 out of 3.

**Why this example?** One turn is enough to show how the ends swap.

### Brute force

Try n = 1, 2, 3 and so on. For rate 0.000000001 this needs about 670 million steps for one report.

### Optimal

If a whole number lies in the range, it has the smallest bottom. Otherwise the range sits between two whole numbers. Subtract the lower one and take 1 divided by both ends. The order of the ends reverses, and so do open and closed. The simplest fraction of the new range gives ours. The numbers shrink as in Euclid's algorithm.

## Writing The Solution

Read the input, call `fewestTrials`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-trials-behind-rounded-r-run]]

The time complexity is O(q · k) and the extra space is O(1).

Common mistake: losing track of which end is open after turning the range over.

**Smallest denominators are found by continued fractions, not by counting up.**
