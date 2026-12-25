## Problem

**Find the largest number of lead swaps in the second half.**

```text
Input     Output
3         4
3 1 7 7   0
5 4 9 5   1
2 0 2 8
```

With p = 3 and both finals 7, every swap raises the needed score by one point: 4, 5, 6, 7. So 4 swaps fit. The other two matches give 0 and 1.

## Understand The Problem

- Red leads with p when the half starts, so the first swap needs Blue at p + 1 or more.
- Each later swap needs the other team to pass the current leader, at least one point higher.
- Points can come in big or small jumps, so a team can also waste its spare points at the end.

> **Note:** The value q does not change the answer, because Blue has to pass p in any case.

## Coming Up With The Solution

### Example 1: Blue has plenty of points

Take p = 2, q = 0, a = 4 and b = 9. Swaps go 2-3, 4-3, 4-9. Red cannot pass 9, so there are 3 swaps. Here min(a - p, b - p) is only 2.

**Why this example?** It shows that the last swap may belong to the team with room to spare.

### Brute force

Try every next step from every score and remember the last leader. The scores reach a thousand million, so this is impossible.

### Optimal

The new leader of the c-th swap has at least p + c points and the old one at least p + c - 1, and steps of exactly that size reach it. Blue leads after an odd c, Red after an even c. With u = a - p and v = b - p: odd c is at most min(v, u + 1), even c at most min(u, v + 1).

## Writing The Solution

Read the input, call `maxSwaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lead-swaps-in-second-half-run]]

The time complexity is O(t) and the extra space is O(1).

Common mistake: using one formula for both teams and forgetting that odd and even counts end with different leaders.

**Find what each overtake costs at least, then check who has to pay last.**
