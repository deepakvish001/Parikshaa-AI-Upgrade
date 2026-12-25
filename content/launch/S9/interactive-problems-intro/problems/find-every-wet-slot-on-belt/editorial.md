## Problem

**List all wet slots using range counts within a budget that grows with the number of wet slots.**

```text
Input   Output
8 2     2
3 6     3 6
```

The whole belt has 2 wet slots. The left half 1-4 has 1, so the right half has 1 without asking. The same rule repeats inside both halves.

## Understand The Problem

- A scan returns a count, not positions.
- The budget depends on `d`, so dry parts must cost almost nothing.
- The count of the whole belt is the first thing to ask.

> **Note:** When a stretch is completely wet, no further question is needed.

## Coming Up With The Solution

### Example 1: a belt of four slots with one wet slot

Take `n = 4` and slot 3 wet. Scan 1-4: it says 1. Scan 1-2: it says 0, so 3-4 holds 1 without a question. Scan slot 3: it says 1, so slot 4 is dry. Three scans, and the budget is 3.

**Why this example?** It shows both free answers, one for a right half and one for the last slot.

### Brute force

Scan every slot alone, `n` questions. With 100000 slots and ten wet ones the budget is far below that.

### Optimal

Write a function that gets a stretch and the number of wet slots in it. If the number is 0, stop. If it equals the length, every slot is wet. Otherwise scan the left half only; the right half holds the rest. A question is spent only on a partly wet stretch. At depth `h` there are at most `2^h` stretches, and at most `d` of them contain a wet slot. So depth `h` costs at most `min(2^h, d)`, which is exactly the budget, plus the first scan.

## Writing The Solution

Read the input, call `wetSlots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:find-every-wet-slot-on-belt-run]]

The time complexity is O(d log(n / d) + d) questions and the extra space is O(log n) besides the answer.

Common mistake: scanning both halves. The second answer is already known and you pay twice.

**A count for the whole minus a count for one part gives the other part for free.**
