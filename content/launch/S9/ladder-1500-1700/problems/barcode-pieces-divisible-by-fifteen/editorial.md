## Problem

**Count the pieces of the barcode that are divisible by 15.**

```text
Input   Output
12075   5
```

In `12075` only ends at `0` and `5` can work. At `0` the pieces `120` and `0` work. At `5` the pieces `12075`, `075` and `75` work. That makes 5.

## Understand The Problem

- A piece is a block of neighbouring digits.
- Leading zeros are allowed.
- Equal looking pieces at different places count separately.

> **Note:** The answer can reach about 5 billion, so it does not fit in 32 bits.

## Coming Up With The Solution

### Example 1: a short code with two zeros

Take `3060`. Ends with 0 are at positions 2 and 4. At position 2 the pieces `30` and `0` work. At position 4 the pieces `3060`, `060`, `60` and `0` work. The answer is 6.

**Why this example?** Several starts work for the same end, and they are exactly the cut points with the same remainder.

### Brute force

Take every start and extend it while keeping the number mod 15. That is about 5 billion steps for 100000 digits.

### Optimal

A number is divisible by 15 exactly when it is divisible by 3 and by 5. For 5 the last digit must be 0 or 5. For 3 the digit sum must be a multiple of 3, which means the prefix sums before and after the piece have the same remainder. So read left to right, keep how many prefixes had each remainder, including the empty one, and when the digit is 0 or 5 add the count of the current remainder.

## Writing The Solution

Read the input, call `countPieces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:barcode-pieces-divisible-by-fi-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: starting with an empty table and losing the pieces that begin at the first digit.

**Split a divisor into parts that each have a simple rule.**
