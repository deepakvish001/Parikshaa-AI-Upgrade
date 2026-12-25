## Problem

**After every change of one coach, find the product of the free berths of all coaches, modulo 1000000007.**

```text
Input   Output
3 4     40
2 3 4   20
2 5     30
1 1     0
3 6
2 0
```

The products are 40, 20 and 30. Then coach 2 becomes empty, so the last answer is 0.

## Understand The Problem

- A plan takes one berth from each coach, so the number of plans is `a[1] * a[2] * ... * a[n]`.
- A change is permanent: the next change starts from the new values.
- One empty coach makes the whole product 0, but the coach can open again later.

> **Note:** The modulus is prime and every value is below it, so each non-zero value has an inverse.

## Coming Up With The Solution

### Example 1: a coach that closes and opens

Take coaches 3 and 7. The product is 21. Change coach 1 to 0: store product 7 and zeros 1, print 0. Change coach 1 to 2: zeros 0, product 14, print 14.

**Why this example?** The second change shows that the product of the other coaches must survive while one coach is empty.

### Brute force

Change the value and multiply all `n` coaches again. That is `n` steps for every change, up to 900 million in all.

### Optimal

Keep `product`, the product of the non-zero values, and `zeros`. To remove an old value, lower `zeros` if it is 0, else multiply by its inverse, which is `old^(p-2)` by Fermat. Add the new value in the same way. The answer is 0 if `zeros > 0`, else `product`.

## Writing The Solution

Read the input, call `planCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:inspector-berth-choices-produc-run]]

The time complexity is O(n + q log p) and the extra space is O(n).

Common mistake: writing `product = product * inverse(old)` when `old` is 0. Fermat gives 0 there, and the product is lost for good.

**Before you divide modulo a prime, ask what happens when the divisor is 0.**
