## Problem

**Join the ticket numbers from L to R and add digits until one digit remains.**

```text
Input   Output
4       2
8 11    5
5 5     9
4 5     9
9 9
```

The first strip is 891011, with digit total 20 and then 2. The strips 5, 45 and 9 give 5, 9 and 9.

## Understand The Problem

- The strip can have far more than 10^18 digits, so it can never be built.
- The answer is never 0, because the strip has a digit that is not zero.
- Each strip is separate.

> **Note:** A number and the sum of its digits leave the same remainder when divided by 9, because 10, 100, 1000 all leave 1.

## Coming Up With The Solution

### Example 1: a short strip across a power of ten

Take 98 to 101, the strip 9899100101. The digits add to 9+8+9+9+1+0+0+1+0+1 = 38, then 11, then 2. The numbers add to 398, and 398 leaves 2 when divided by 9.

**Why this example?** The numbers change length inside the strip, but the rule does not care where one number ends.

### Brute force

Build the strip as text and add the digits. A range of 10^18 numbers cannot even be written down.

### Optimal

The strip has the same remainder by 9 as `L + (L+1) + ... + R`, which is `(L+R)·(R−L+1)/2`. Take `(L+R) mod 9` and `(R−L+1) mod 9`. Multiply them, then multiply by 5, the number that undoes 2 modulo 9. If the result is 0, the digit is 9.

## Writing The Solution

Read the input, call `stripDigit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:long-ticket-strip-single-digit-run]]

The time complexity is O(1) per strip and the extra space is O(1).

Common mistake: computing `(L+R)·(R−L+1)/2` directly in 64-bit integers, which overflows.

**Digit sums forget the order and the length of numbers, but keep the remainder by 9.**
