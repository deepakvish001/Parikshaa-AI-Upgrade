## Problem

**Show the vegetarian items that cost less than 50 rupees.**

In the sample, Poha and Tea qualify. Thali is veg but costs 90. Chicken Puff costs 30 but is not veg.

## Understand The Problem

There are two tests, and a row must pass both.

> **Note:** `AND` keeps a row only when both sides are true. `OR` keeps it when either side is true, which would let in the Thali and the Chicken Puff.

## Coming Up With The Solution

Think of an egg roll for 40 and a veg dosa for exactly 50.

**Why this example?** Both look close, and both must be left out. Egg is not `'veg'`, so ask for `'veg'` itself, not for "anything but non-veg". And 50 is not less than 50.

## Writing The Solution

Write both conditions in `WHERE`, joined by `AND`. Text values go in single quotes. The second tab swaps the order of the tests, which changes nothing.

[[code-tabs]]

## Testing / Reflection

If nothing matches, the result is empty. The same item at two counters gives two rows.

**Time complexity:** each row is checked once, `O(n)`.

Read the condition aloud for one row: "it is veg, and it costs less than 50". Both halves must be true.

**Common mistakes:** `OR` in place of `AND`, `<=` in place of `<`, and counting egg as veg.
