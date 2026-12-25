## Problem

**Count the ways to seat k chasers with the captain on square s and put one bottle in each of the k+1 gaps.**

```text
Input    Output
11 4 6   20
```

The left side of square 6 has 5 squares and so has the right side. Only the splits with 1 and 2, or 2 and 1, chasers fit, and each gives 10.

## Understand The Problem

- A plan fixes both the chaser squares and the bottle squares.
- The captain's square is fixed; the other chasers have no names.
- A gap without an empty square gives 0 plans.

> **Note:** The product of the gap sizes is exactly the number of bottle choices for one seating.

## Coming Up With The Solution

### Example 1: seven squares, two chasers

Take n = 7, k = 2, s = 4. Either the captain is the second chaser: left of her are squares 1 to 3, and we need bottle, chaser, bottle there, 1 way; right of her we need one bottle among 3 squares, 3 ways. Or she is the first chaser, which gives 3 ways by symmetry. The total is 6.

**Why this example?** It shows both splits and that each side is again an alternating pattern.

### Brute force

Try every seating and multiply the gap sizes. The number of seatings explodes with n.

### Optimal

Read the chosen squares from left to right: bottle, chaser, bottle, ..., bottle. Any set of 2k+1 squares gives exactly one plan. The captain is at an even position. With a chasers on her left, choose 2a+1 squares from the s-1 on the left and 2(k-1-a)+1 from the n-s on the right. Add the products for a from 0 to k-1, using factorials and their inverses.

## Writing The Solution

Read the input, call `countPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kho-kho-bottles-captain-seat-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting the two end gaps, which changes the odd numbers into even ones.

**One choice inside every gap is often just one bigger selection.**
