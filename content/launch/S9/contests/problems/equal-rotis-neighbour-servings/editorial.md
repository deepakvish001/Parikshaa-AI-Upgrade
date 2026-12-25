## Problem

**Make all thalis equal by giving one roti each to two neighbours at a time, with as few servings as possible.**

```text
Input         Output
6             4
3 1 1 1 1 3
```

Two servings for pahalwans 2 and 3 and two for pahalwans 4 and 5 lift the four middle thalis from 1 to 3. The ends already have 3.

## Understand The Problem

- A serving always touches two neighbours.
- The final number of rotis is free to choose.
- The order of servings does not matter, only how many each pair gets.

> **Note:** Each serving adds 2 rotis in total, so for a fixed final number the number of servings is already decided. Fewest servings means smallest final number.

## Coming Up With The Solution

### Example 1: a row where the ends are low

Take thalis 1, 3, 1, 3 and a final number T. The first pair needs T - 1. The second needs T - 3 - (T - 1), which is -2. That is negative, so no T works and the answer is -1.

**Why this example?** One negative pair that does not depend on T is enough to stop the whole row.

### Brute force

Search over all rows of thalis, one serving at a time. It is correct for tiny inputs, but the number of rows explodes long before n reaches ten.

### Optimal

Pahalwan 1 is reached only by pair 1, so that pair gets `T - rotis[1]`. Pahalwan 2 then forces pair 2, and so on. Pair i gets `T - s` when i is odd and `-s` when i is even, where `s = rotis[i] - s`, using the previous `s`. Even pairs therefore need `s <= 0` whatever T is. Odd pairs need `T >= s`. The last thali gives an equation: for even n the T cancels, so the alternating sum must match and we take the smallest allowed T; for odd n it fixes T exactly. Add the pair counts in 64 bits.

## Writing The Solution

Read the input, call `fewestServings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:equal-rotis-neighbour-servings-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: forgetting that the answer can be near 10^13, or that a pair count can be negative.

**When each operation touches neighbours, the first element forces everything.**
