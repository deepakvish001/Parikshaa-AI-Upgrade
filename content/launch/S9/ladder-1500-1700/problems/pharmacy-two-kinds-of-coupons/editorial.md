## Problem

**Put at most one coupon on each medicine so that the bill is as small as possible.**

```text
Input              Output
5 2 2 50           240
200 60 90 30 120
```

The half coupons take 200 and 120, and the flat ones take 90 and 60. They save 100, 60, 50 and 50, which is 260, so the bill of 500 becomes 240.

## Understand The Problem

- `k` and `m` are how many coupons of each kind you have.
- A flat coupon never saves more than the price itself.
- A half coupon saves the price divided by 2, rounded down.

> **Note:** Both savings stay the same or grow when the price grows. So moving a coupon to a costlier medicine never hurts.

## Coming Up With The Solution

### Example 1: a huge price next to a middle price

Take f = 100, one coupon of each kind, and prices 1000, 190 and 100. The two costliest are 1000 and 190. Half minus flat is 400 for 1000 and -5 for 190. So 1000 gets half and 190 gets flat. The saving is 600 and she pays 690.

**Why this example?** It shows that which price gets half depends on the difference, not only on the size.

### Brute force

Try no coupon, flat or half for every medicine, keeping counts. This costs about n times k times m, far too slow for 80000 medicines.

### Optimal

Sort the prices and keep the k + m largest. Give all of them the flat saving. Turning one into half changes the total by `x/2 - min(x, f)`. Sort these changes and take the largest ones. You must take at least enough so that no more than k stay flat, and after that only the positive ones, up to m.

## Writing The Solution

Read the input, call `smallestBill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pharmacy-two-kinds-of-coupons-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: giving half coupons to the most costly medicines by habit. A price a little above f gains less from half than from flat.

**When two resources compete, start with one and sort by the gain of switching.**
