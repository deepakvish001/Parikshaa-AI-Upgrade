## Problem

**How do you order a queue by row, largest first, without disturbing people of the same row?**

```text
Input     Output
3         Boarding
asha 12   1 ravi 30
ravi 30   2 zoya 25
zoya 25   3 asha 12
          Doors closed
```

The rows are 12, 30 and 25. Largest first gives `ravi`, `zoya`, `asha`, and they are numbered 1 to 3.

## Understand The Problem

- The queue order is the input order.
- A tie must keep that order, so names must not decide it.

> **Note:** the number at the front counts the boarding order, not the queue order.

## Coming Up With The Solution

### Example 1: two people in one row

Take `kiran 4`, `bela 8`, `asha 4`. Row 8 boards first. In row 4, `kiran` stands ahead of `asha`, so `kiran` goes first although `asha` is earlier in the alphabet.

**Why this example?** here name order and queue order disagree.

### Brute force

For every row from 100 down to 1, read the queue again and print the people of that row. It is correct, but it needs the queue stored and read a hundred times.

### Optimal

`sort -s -k2,2nr` sorts on field 2 as a number, largest first. `-s` makes the sort stable: lines with equal keys stay as they came. Then `nl` numbers the lines. `-w1` removes the padding before the number and `-s' '` puts one space after it.

## Writing The Solution

Read the input, call `boarding_order`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting upwards and reversing with `tac`, which also reverses the people inside a row.

**When ties must keep their order, say `sort -s`.**
