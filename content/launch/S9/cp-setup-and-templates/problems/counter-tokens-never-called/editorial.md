## Problem

**For each shift, count the tokens never called and find the smallest of them.**

```text
Input       Output
1           4 3
6 5
2 9 1 2 0
```

The valid calls are 2, 1 and 2, so the set is {1, 2}. Six tokens minus two leaves 4, and the first one missing is 3.

## Understand The Problem

- Tokens are the whole numbers from 1 to `n`.
- A typed number outside that range is ignored.
- Repeats add nothing.

> **Note:** The limit on the sum is on `m`, not on `n`. That is the sign that the work must depend on `m` only.

## Coming Up With The Solution

### Example 1: a gap near the front

With `n = 8` and typed numbers 3, 1, 1, 12, the set is {1, 3}. There are 8 - 2 = 6 missing tokens. Token 1 is in the set and 2 is not, so the answer is 6 2.

**Why this example?** It has a repeat and a slip, the two things that spoil a plain count of calls.

### Brute force

Test each token from 1 to n against the list. With n of a billion this never ends, though it is a fine checker when n is below ten.

### Optimal

Build a set of the valid numbers. The missing count is `n` minus its size. Try 1, 2, 3 and so on until one is not in the set. It stops after at most size + 1 tries.

## Writing The Solution

Read the input, call `neverCalled`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:counter-tokens-never-called-run]]

The time complexity is O(m) expected per shift and the extra space is O(m).

Common mistake: making a boolean array of size `n` for each shift, which runs out of time and memory.

**When n is huge and the data is small, store what you saw, not what you expect.**
