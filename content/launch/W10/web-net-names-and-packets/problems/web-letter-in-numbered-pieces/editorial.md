## Problem

**Which text do the numbered pieces make, or which numbers never came?**

```text
Input     Output
2         boil-milk-stir-well
4 4       missing 2
3 -stir
1 boil
4 -well
2 -milk
3 2
3 ice
1 add
```

The first recipe has all numbers from 1 to 4, so the four texts are read in that order. In the second one pieces 3 and 1 came, and 2 did not.

## Understand The Problem

- `total` says which numbers must be there; the number of arrivals does not.
- A copy has the same text, so it does not matter which of the two you keep.

> **Note:** This happens to every page you open. Large data travels in many small packets, and TCP (RFC 9293) numbers the bytes so that the receiver can put them in order.

## Coming Up With The Solution

### Example 1: a short note

Take `total = 3` and the arrivals `2 -tea`, `3 -now`, `2 -tea`, `1 make`. The places become empty, `-tea`, empty; then `-now` fills place 3; the copy changes nothing; `make` fills place 1. Read from 1 to 3: `make-tea-now`.

**Why this example?** four arrivals came for three pieces, and the answer is still right.

### Brute force

For each number search all arrivals. With 20000 pieces and 40000 arrivals that can be 800 million looks.

### Optimal

The number on a piece is already its place. Make an array with `total` empty places and write each text into the place of its number. Then walk once from 1 to `total` and note the empty places. If there are none, join the texts.

## Writing The Solution

Read the input, call `joinPieces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total + k) and the extra space is O(total).

Common mistake: Sorting the pieces with plain `sort()`. JavaScript then compares them as text, and piece 10 comes before piece 2. Give `sort` a rule, `(a, b) => a[0] - b[0]`, or do not sort at all.

**The number on a piece, not its time of arrival, says where it belongs.**
