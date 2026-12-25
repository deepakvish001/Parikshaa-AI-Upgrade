## Problem

**For each token, find the total minutes during which it is the smallest token inside.**

```text
Input   Output
3       3 7 3
5 8
2 12
10 15
```

Token 2 is alone first. Token 1 enters at 5 and takes the phone until 8. Token 2 has it again until 12, when only token 3 is left. So the totals are 3, 7 and 3.

## Understand The Problem

- The token of a courier is the line number of their visit.
- A courier may hold the phone in several separate pieces.
- The output has one number for every token, in token order.

> **Note:** Entry order and token order are different things, so sort the entries by minute.

## Coming Up With The Solution

### Example 1: a holder who leaves

Take token 1 with (0, 4), token 2 with (1, 3) and token 3 with (2, 7). Token 1 holds from 0 to 4. At minute 4 token 2 has already left, so token 3 holds from 4 to 7. The answer is 4 0 3.

**Why this example?** Token 2 leaves while it is not the holder, so it must be thrown out later.

### Brute force

For every gap between moments, scan tokens from 1 until one is inside. With 40000 couriers this can take billions of steps.

### Optimal

The holder stays the same between two neighbouring moments. Go through the sorted moments. Push the tokens that have entered into a min-heap. While the top token has already left, pop it. A departed token deeper in the heap does no harm: it will be popped when it reaches the top. Add the length of the gap to the top. Each token is pushed and popped once.

## Writing The Solution

Read the input, call `phoneMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smallest-token-holds-the-phone-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: popping with `if` instead of `while`. Several couriers may have left, one below the other.

**A heap can keep stale items if you check the top before using it.**
