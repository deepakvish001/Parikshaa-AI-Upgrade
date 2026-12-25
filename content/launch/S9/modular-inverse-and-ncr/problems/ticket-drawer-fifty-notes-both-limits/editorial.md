## Problem

**Count the orders of `a` notes of ₹50 and `b` of ₹100 in which the drawer never runs out and never overflows.**

```text
Input     Output
3 3 0 1   1
```

With room for one note and none at the start, a ₹50 must come first and then the two kinds must alternate. So there is one order.

## Understand The Problem

- `s` is the number of ₹50 notes at the start, `c` the room.
- A ₹50 payer moves the count up by one, a ₹100 payer down by one.
- The final count is `s + a - b`; if it is outside `0..c`, the answer is 0.

> **Note:** Without the room limit this is the usual ballot idea. The second limit changes it into a walk between two lines.

## Coming Up With The Solution

### Example 1: a small drawer with room for two

Take `a = 2`, `b = 2`, `s = 0`, `c = 2`. The count starts at 0, so the first payer must give ₹50. Orders that work are 50,100,50,100 and 50,50,100,100. So there are 2.

**Why this example?** The drawer reaches both the floor and the ceiling in this example, so both limits matter.

### Brute force

Keep the number of orders for each count in the drawer. It costs `O((a+b)·c)`, about 10^10 here.

### Optimal

Think of the count as a walk that must avoid the levels `-1` and `c+1`. All walks that end at `s + a - b` number `C(n, a)` with `n = a + b`. A walk that touches a forbidden level can be mirrored at it, which counts it as a walk to a different end. Doing this for both lines in turn gives `sum C(n, a + k(c+2)) - sum C(n, b - s - 1 + k(c+2))` over all integers `k`. Only indices in `0..n` count, so there are about `n/(c+2)` terms on each side.

## Writing The Solution

Read the input, call `countQueues`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ticket-drawer-fifty-notes-both-run]]

The time complexity is O(a + b + log MOD) and the extra space is O(a + b).

Common mistake: subtracting only one mirror for each line. A walk that touches both lines is then removed twice.

**Two walls mean repeated mirrors with alternating signs, two steps of `c + 2`.**
