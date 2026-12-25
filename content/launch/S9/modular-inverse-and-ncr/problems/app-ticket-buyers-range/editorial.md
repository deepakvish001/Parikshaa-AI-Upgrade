## Problem

**For many ranges, find the probability that the number of app users lies inside.**

```text
Input     Output
4 1 2 3   1
0 4       375000003
2 2       812500006
3 4
```

With `a/b = 1/2` and 4 passengers, the counts 0 to 4 have 1, 4, 6, 4 and 1 outcomes out of 16.

## Understand The Problem

- Each passenger decides alone, so probabilities multiply.
- `l` and `r` are both included.
- `a = 0` and `a = b` are allowed.

> **Note:** `b` is at most 10^9, below the modulus, so it has an inverse.

## Coming Up With The Solution

### Example 1: two passengers

n = 2 and x = 1/3. The terms are 4/9, 4/9 and 1/9. The range 1 to 2 is 4/9 + 1/9 = 5/9.

**Why this example?** It shows how unequal chances change the terms.

### Brute force

For each question add the terms from `l` to `r`. That is 100000 terms for 30000 questions.

### Optimal

The chance of exactly `i` app users is `C(n, i) * x^i * (1-x)^(n-i)`, because you pick which passengers and then multiply. Prepare factorials, inverse factorials and the powers of `x` and `1-x`. Add the terms into a prefix array. A question is `P[r+1] - P[l]`, made non-negative modulo p.

## Writing The Solution

Read the input, call `chances`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:app-ticket-buyers-range-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: finding each term from the previous one by multiplying `x / (1-x)`. When `x = 1` that divides by 0 and every term becomes 0.

**Prepare all terms once, then answer each range with one subtraction.**
