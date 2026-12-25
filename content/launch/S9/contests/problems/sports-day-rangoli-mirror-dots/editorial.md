## Problem

**Find the fewest dots to add so that some vertical line becomes a mirror of the rangoli.**

```text
Input   Output
5       2
1 1
5 1
3 4
2 2
7 2
```

In sample 1 the line x = 3 matches (1,1) with (5,1), and (3,4) is on it. The dots (2,2) and (7,2) have no image, so 2 dots are added.

## Understand The Problem

- A mirror line is fixed by the number `s = 2c`, which is a whole number.
- A dot `(x, y)` is happy when `(s - x, y)` is also a dot.
- Every unhappy dot needs exactly one new dot, and two unhappy dots never share it.

> **Note:** So for one line the cost is n minus the number of happy dots. We only have to find the line with the most happy dots.

## Coming Up With The Solution

### Example 1: a row of three and a lonely dot

Take dots (0,0), (2,0), (6,0) and (9,9). In row 0 the ordered pairs give the sums 0, 2, 6, 2, 4, 8, 6, 8, 12. In row 9 the pair of the dot with itself gives 18. Sums 2, 6 and 8 appear twice and no sum appears more often. So two dots are happy and 4 - 2 = 2 dots are added.

**Why this example?** Several lines tie for the best, and none of them is the middle of the picture. A guess from the leftmost and rightmost dot would miss them.

### Brute force

Try the line of every pair in a row and, for each dot, search the list for its image. With 1500 dots in one row this is billions of steps.

### Optimal

A dot at x is happy for the sum s exactly when some dot of its row is at s - x. Since points are different, there is at most one such partner. So the number of ordered pairs in a row with sum s is the number of happy dots. Put a dot with itself too: it lies on the line. Collect all these sums, at most n squared of them, and find the most frequent one.

## Writing The Solution

Read the input, call `dotsToAdd`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sports-day-rangoli-mirror-dots-run]]

The time complexity is O(n^2 log n) and the extra space is O(n^2).

Common mistake: pairing only two different dots. A dot on the mirror then looks unmatched and the answer is too large.

**To find a mirror, let every pair vote for the line that would match it.**
