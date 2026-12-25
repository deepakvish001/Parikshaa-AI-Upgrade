## Problem

**Print the number of bills, the sum and the largest bill of every counter, then a line for the whole file.**

```text
Input           Output
4               tea bills=3 net=25 top=coffee:20
tea chai 10     snack bills=1 net=25 top=puff:25
snack puff 25   ALL bills=4 net=50
tea coffee 20
tea lassi -5
```

Tea adds `10 + 20 - 5` and its largest bill is coffee. Snack has only the puff.

## Understand The Problem

- The counter name is the key of every array.
- A refund lowers the sum and can still be the top bill.
- An equal amount does not replace the top.

> **Note:** `for (c in count)` has no promised order, and `asort` does not exist in this awk.

## Coming Up With The Solution

### Example 1: A day of refunds

Bills of one counter are -8, -3 and -3. The first bill sets the top to -8. The second is larger, so the top becomes -3. The third is equal and changes nothing. The sum is -14.

**Why this example?** With only negative amounts, a maximum that starts at 0 would never move.

### Brute force

Reading the file once per counter works for a few counters, but the work grows with counters times lines.

### Optimal

Read each line once. When a counter is seen for the first time, add it to `name[++n]` and take its first bill as the top. Then count, add and compare strictly. At the end walk `name` from 1 to `n` and use `printf`, which also prints 0 for a sum that was never set.

## Writing The Solution

Read the input, call `report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(c).

Common mistake: Leaving the top empty at the start and comparing with `>` loses every counter whose bills are all zero or below.

**Start a maximum from the first real value, and keep your own order.**
