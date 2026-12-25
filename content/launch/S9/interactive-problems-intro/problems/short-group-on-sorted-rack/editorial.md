## Problem

**Find the only code that has fewer than `k` cartons, and where it starts, with few questions.**

```text
Input      Output
23 3 4 1   14 13
```

The codes change every 3 slots until code 14, which fills only slots 13 and 14. After it the groups are shifted by one slot.

## Understand The Problem

- `ask(i)` shows one slot only; you never see the whole rack.
- All codes except one take exactly `k` slots.
- The codes themselves tell you nothing about their place, so only compare them with each other.

> **Note:** The number of cartons in the short code is `n % k`, so you know it before asking anything.

## Coming Up With The Solution

### Example 1: a small rack with groups of two

Take `k = 2` and the codes `3 3 6 7 7 9 9`. The pair of slots 1-2 holds 3 and 3: still in line. The pair 3-4 holds 6 and 7: broken. So code 6 is the short one and starts at slot 3.

**Why this example?** It shows that one broken pair is enough to know which side the answer is on.

### Brute force

Read the slots in order and measure every run of equal codes. With `n` up to a billion this takes far too many questions.

### Optimal

Call a group of `k` slots, starting at slot `m*k + 1`, in line when its first and last codes are equal. Every group before the short code is in line. From the short code on, the start is shifted by `k - n % k` slots, so each such block of `k` slots covers two codes. This is a no, no, no, yes, yes pattern, and binary search finds the first yes. The last group is never asked: if everything before it is in line, it is the answer. One final question reads the code.

## Writing The Solution

Read the input, call `shortRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:short-group-on-sorted-rack-run]]

The time complexity is O(log(n / k)) questions and the extra space is O(1).

Common mistake: thinking that the codes are 1, 2, 3 and so on, and comparing a slot with its group number.

**When exact grouping breaks at one place, check the ends of a group and binary search the break.**
