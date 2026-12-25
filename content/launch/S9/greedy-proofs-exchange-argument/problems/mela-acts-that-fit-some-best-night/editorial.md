## Problem

**Find the best programme size, and count the acts in some and in every best programme.**

```text
Input   Output
4       3 4 2
1 3
2 4
5 7
8 9
```

Acts 1 and 2 overlap, so only one of them is taken; acts 3 and 4 fit after either.

## Understand The Problem

- Acts may touch.
- "Some" counts acts that can be part of a best programme.
- "Every" counts acts that cannot be left out.

> **Note:** One greedy run gives only one best programme, and there may be very many.

## Coming Up With The Solution

### Example 1: two candidates for one place

Take (1, 2), (1, 3), (4, 5). The best size is 2. The first two have 0 acts before and 1 after, so both fit at place 1. The third is alone at place 2. So some = 3 and every = 1.

**Why this example?** A place with two candidates forces neither.

### Brute force

Try all 2^n sets and keep the largest ones. It works for about 20 acts.

### Optimal

Taking the act that ends first, again and again, gives a list of ends; the number of these ends up to minute x is the most acts that finish by x. The same from the latest start gives the most acts after a minute. Act i is usable if these two counts plus 1 equal the best size. In any best programme a usable act sits at place before + 1: it cannot be later, and if it were earlier there would be too few acts before it. Every best programme fills every place, so an act is forced exactly when it is the only usable act of its place.

## Writing The Solution

Read the input, call `bestProgrammes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mela-acts-that-fit-some-best-n-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using only the two greedy programmes.

**Count what fits on each side, then look at each layer.**
