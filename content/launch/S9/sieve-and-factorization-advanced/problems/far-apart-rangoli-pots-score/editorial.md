## Problem

**Find the largest value of gcd of two pots times the distance between them.**

```text
Input     Output
4         9
6 5 4 9
```

The pots with 6 and 9 grams are at positions 1 and 4. Their gcd is 3 and the distance is 3, which gives 9.

## Understand The Problem

- Position matters, so the row must not be sorted.
- The two pots are different, but their values may be equal.
- The answer can reach about 10^10, so it needs 64 bits.

> **Note:** A pair with gcd 1 still scores its distance, so the answer is at least 1.

## Coming Up With The Solution

### Example 1: a number that is not in the row

Take the pots 10, 1, 1, 15. For d = 5 the multiples are at positions 1 and 4, giving 5 times 3, which is 15. No pot holds 5 grams, but 5 still has to be tried.

**Why this example?** The best d need not be the value of any pot.

### Brute force

Take the gcd of all pairs. With 100000 pots that is about 5 billion gcds.

### Optimal

Turn the question around. Fix `d` and look only at pots whose value `d` divides. Among them, the farthest two are the first and the last. Their true gcd is at least `d`, so `d` times their distance is never more than their real score. For `d` equal to the gcd of the best pair, it is at least the best score. So the largest of these numbers is the answer. Visiting all multiples of all `d` takes about `A log A` steps.

## Writing The Solution

Read the input, call `bestScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:far-apart-rangoli-pots-score-run]]

The time complexity is O(n + A log A) and the extra space is O(A).

Common mistake: trying only pairs that include the first or last pot, or keeping the product in 32 bits.

**When exact gcd is hard, allow a multiple and notice that the maximum does not change.**
