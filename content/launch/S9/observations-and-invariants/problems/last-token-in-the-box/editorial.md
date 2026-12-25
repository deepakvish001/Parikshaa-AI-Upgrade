## Problem

**For each window of tokens, decide whether the last token the clerk makes is odd or even.**

```text
Input       Output
5 3         OEE
3 4 5 2 7
1 2
1 3
4 4
```

The first window holds 3 and 4, so the last token is 7 or 1, both odd. The second holds 3, 4, 5 with sum 12, so it ends even. The third is the single token 2.

## Understand The Problem

- A step removes two tokens and adds one, so a window of length k needs k-1 steps.
- The clerk chooses between the sum and the difference, but the question has one answer for every choice.
- Windows do not affect each other.

> **Note:** The difference `|x − y|` and the sum `x + y` differ by twice the smaller number, which is even. So both have the same parity.

## Coming Up With The Solution

### Example 1: one window worked out by two different players

Take the window 5, 2, 6. One player adds always: 7, then 13. Another subtracts: 5 and 2 give 3, then 3 and 6 give 3. Both end with an odd number, and the sum 13 is odd too.

**Why this example?** The two players get different numbers but the same parity. That is the thing that stays.

### Brute force

For each window, play all the steps on a copy of the tokens. One window costs up to 50000 steps and there are 50000 windows, about 2.5 billion steps.

### Optimal

Each step keeps the parity of the total in the box. So the last token has the parity of the window sum. Build `odd[i]`, the parity of the first `i` tokens. A window from `l` to `r` is odd exactly when `odd[r]` and `odd[l-1]` differ. Each window then costs one comparison.

## Writing The Solution

Read the input, call `lastTokenParity`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:last-token-in-the-box-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: using `odd[l]` in place of `odd[l-1]`, which drops the first token of every window.

**When a process has free choices, first look for the thing no choice can change.**
