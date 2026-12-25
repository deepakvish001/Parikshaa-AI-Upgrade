## Problem

**Find the expected number of athletes called before the ground is empty.**

```text
Input   Output
4       748683267
4 4
2 3
1 1
3 1
```

Athlete 3 can be sent home by all four, so his chance is 1/4. Athlete 1 cannot be sent home by anyone else.

## Understand The Problem

- A called athlete removes everyone who is not better in either event.
- Two athletes with the same scores remove each other.
- The answer is a fraction, printed modulo a prime.

> **Note:** Removing is passed on: if B can remove A and C can remove B, then C can remove A.

## Coming Up With The Solution

### Example 1: three athletes in a chain

Take scores (1,1), (2,2), (3,3). The weakest is called only if he is picked before the other two, chance 1/3. The middle one only if picked before the best, chance 1/2. The best is always called. The sum is 1 + 1/2 + 1/3 = 11/6.

**Why this example?** It shows that each athlete can be studied alone.

### Brute force

Work out the expected value of every set of athletes still on the ground. There are 2^n sets.

### Optimal

Add the chance of every athlete. Think of picking as a random order of all athletes in which removed ones are skipped. Athlete `i` is called exactly when he is first among the `d` athletes who can remove him, himself included: if one of them came earlier, then he, or a stronger one who removed him, has already removed `i`. So the chance is `1/d`. Count `d` by going down the sprint points and asking a Fenwick tree on jump points. Add a whole group of equal sprint points before asking. Precompute the inverses.

## Writing The Solution

Read the input, call `expectedCalls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trial-calls-until-ground-is-em-run]]

The time complexity is O(n log C), C is the largest score and the extra space is O(C).

Common mistake: asking the tree before all athletes with the same sprint points are in.

**For an expected count, add the chance of each item.**
