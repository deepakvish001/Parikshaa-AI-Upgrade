## Problem

**Find the smallest extra reach B so that at most m matchsticks burst every cracker.**

```text
Input   Output
4 2     5
1 2
4 1
10 1
20 0
```

The gaps before the crackers at 4, 10 and 20 are 1, 5 and 9. Two matchsticks allow one open gap, so the gap of 9 stays open and B must close the gap of 5.

## Understand The Problem

- Sparks only move forward, from a smaller position to a larger one.
- A spark reaching exactly the next position counts.
- One B is added to every cracker at once.

> **Note:** The crackers are not sorted in the input, and a long reach can pass over many crackers.

## Coming Up With The Solution

### Example 1: one long reach over a short one

Crackers (1, 6), (3, 0) and (12, 0), one matchstick. The furthest reach stays 7, even after position 3. The only gap is 12 minus 7, so B = 5.

**Why this example?** It shows that the previous cracker is not the one that matters; the furthest reach is.

### Brute force

Try B = 0, 1, 2 and count matchsticks for each. The answer can be near a billion, so this is far too slow.

### Optimal

In sorted order, a cracker needs its own matchstick only when the furthest reach x + r before it is short of it. Adding B moves all these reaches forward by the same amount, so the same cracker stays the furthest one. So each gap closes on its own, exactly when B is at least its size. With m matchsticks at most m - 1 gaps may stay open. It is best to leave the largest ones open: swapping an open small gap with a closed large one would only lower the B needed. So the answer is the m-th largest gap, or 0 when there are fewer than m gaps.

## Writing The Solution

Read the input, call `extraPowder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cracker-line-extra-powder-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: answering 0 when there are exactly m gaps.

**When one number widens everything equally, sort the gaps and keep the largest ones open.**
