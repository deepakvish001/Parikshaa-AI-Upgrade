## Problem

**How do we turn a log of balls into one row per batter, in the order they arrived, and name the top scorer?**

```text
Input            Output
Aman,Zed,4       Aman             6   2 300.00 notout
Bina Rao,Zed,1   Bina Rao         1   2  50.00 out
Aman,Vik,2       top Aman 6
Bina Rao,Vik,W
```

Aman's two balls give 6 runs, so 300.00. Bina Rao has 1 run from 2 balls and the second ball was a `W`.

## Understand The Problem

- The comma separates fields, so names with spaces stay whole.
- A `W` adds a ball but no run; as a number it is 0.
- Order is by first ball faced, not by name or score.

> **Note:** `for (k in a)` visits keys in no promised order.

## Coming Up With The Solution

### Example 1: Three balls

Take `Uma,Z,0`, `Vir,Z,4`, `Uma,Z,4`. Uma is new, so `order[1]` is Uma. Vir is `order[2]`. The third line finds Uma already in `balls`. Totals are Uma 4 from 2 and Vir 4 from 1. The tie goes to Uma.

**Why this example?** Uma's first ball scores nothing, which catches a check on the run total, and the scores end equal.

### Brute force

One could list the batters and then `grep` the log once for each. It reads the file again for every name and still needs care with order.

### Optimal

Test `!($1 in balls)` before counting the ball: `in` asks whether the key exists, not whether its value is zero. Then add to `balls` and `runs` and mark `out`. In `END` walk `order` by index, print each row and keep the strictly greatest score.

## Writing The Solution

Read the input, call `tally`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(balls) and the extra space is O(batters).

Common mistake: Using `!runs[$1]` to mean a new batter, which repeats anyone still on zero.

**Arrays hold totals; a second numbered array holds the order.**
