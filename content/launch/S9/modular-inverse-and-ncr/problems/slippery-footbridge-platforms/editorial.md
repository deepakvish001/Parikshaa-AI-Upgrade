## Problem

**Find the expected minutes from platform l to the first arrival at platform r.**

```text
Input   Output
4 4     10
1 2     5
1 2     0
1 1     2
1 2
0 4
1 3
2 2
0 1
```

With chance 1/2 on bridge 0, `e[0] = 2`. On bridge 1, `e[1] = 2 + 2 = 4`. The sure bridge gives 1, and the last gives 3.

## Understand The Problem

- Every try costs 1 minute, whether it works or not.
- A failed try moves him back one platform, except at platform 0.
- Questions do not change the chances.

> **Note:** All `a[i]` are positive and below the modulus, so `a[i]` has an inverse.

## Coming Up With The Solution

### Example 1: two bridges with chance one third

e[0] = 3. e[1] = (3 + 2 * 3) / 1 = 9. From 0 to 2 the expected time is 12, and from 1 to 2 it is 9.

**Why this example?** It shows that a failed try on the second bridge costs the first one again.

### Brute force

Write an equation for each platform and solve the system for each question. It is far too slow beyond a few platforms.

### Optimal

He must pass platforms one by one, so `time(l, r) = e[l] + ... + e[r-1]`. For `e[i]` look at the first try: 1 minute, and if it fails, he needs `e[i-1]` to come back and then `e[i]` again. So `e[i] = 1 + (1-p)(e[i-1] + e[i])`. Solving gives `e[i] = (b + (b-a) e[i-1]) / a`. Keep prefix sums and subtract.

## Writing The Solution

Read the input, call `walkTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:slippery-footbridge-platforms-run]]

The time complexity is O(n log p + q) and the extra space is O(n).

Common mistake: forgetting the `e[i]` on the right side, and writing `e[i] = 1 + (1-p) e[i-1]`.

**Split a long walk into first arrivals, and each one depends only on the one before.**
