## Problem

**Count the choices of one size from each list whose product is divisible by k.**

```text
Input   Output
3 12    11
2 3 4
2 6 5
1 3 2
```

With k = 12 and lists `2 3 4`, `2 6 5`, `1 3 2`, the pairs of the first two lists allow 1, 3, 0, 1, 1, 0, 1, 3 and 1 cartons. That is 11.

## Understand The Problem

- A choice is three positions, not three values.
- Only divisibility of the product by `k` matters.
- `k` itself can be a large prime.

> **Note:** A number up to 10^9 has at most 1344 divisors.

## Coming Up With The Solution

### Example 1: a small k

Take k = 6, a = 2, 5, b = 1, 3 and c = 1, 2. With a = 2 the rest must give 3: only b = 3, with both c, so 2 choices. With a = 5 the rest must give 6: b = 3 with c = 2, so 1 choice. Total 3.

**Why this example?** One list member can supply one prime and another the second, so the factors add up across lists.

### Brute force

Test every triple. With 100000 sizes per list that is 10^15 tests.

### Optimal

A factor of `x` that is not in `k` never helps, so replace `x` by `gcd(x, k)`. These values are divisors of `k`, so count how many positions have each. For each divisor `h`, count the third list values that are multiples of `h`. For values `g1` and `g2` of the first two, they already supply `have = gcd(g1 * g2, k)`, so the third must be a multiple of `k / have`. Add `m1 * m2 * multiples[k / have]`. At most 1344 squared pairs, about 1.8 million.

## Writing The Solution

Read the input, call `countChoices`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:carton-orders-filling-full-pal-run]]

The time complexity is O(√k + n log k + D^2 log D), D is the number of divisors of k and the extra space is O(D).

Common mistake: using the lcm of g1 and g2 instead of adding their prime powers, or asking the third value to be exactly the missing part.

**For divisibility by k, only gcd with k matters, and there are few such values.**
