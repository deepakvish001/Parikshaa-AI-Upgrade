## Problem

**Say which courier wins on a row or a ring of parcels.**

```text
Input      Output
4          First
8 3 row    Second
8 3 ring   Second
4 1 row    First
3 5 ring
```

A row of 8 can be cut into two equal halves by taking two middle parcels, so the starter wins. On a ring the second courier makes that cut instead.

## Understand The Problem

- Only neighbouring parcels can be taken together, and gaps never close.
- Two separate equal groups behave like a mirror.
- `k = 1` leaves no freedom at all.

> **Note:** Brute force on small racks shows the same table; the mirror idea explains it.

## Coming Up With The Solution

### Example 1: a row of 9

In a row of 9 with k = 3 the starter takes slot 5. Slots 1 to 4 and 6 to 9 remain. If the other takes slots 2 and 3, the starter takes slots 7 and 8. He always has a reply, so he takes the last parcel.

**Why this example?** It shows the reply that copies the other turn from the far side.

### Brute force

Treat the set of remaining parcels as a bitmask and try every block. This stops working at about 20 parcels, and here n reaches 10^18.

### Optimal

If `k = 1`, exactly n turns happen, so an odd n wins for the starter. If `k ≥ 2`, in a row the starter removes 1 or 2 middle parcels, matching the parity of n, and leaves two equal halves to mirror. On a ring he wins at once if `n ≤ k`. Otherwise his turn leaves a single line, and the second courier makes the same middle cut.

## Writing The Solution

Read the input, call `pickWinner`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ring-and-row-parcel-pickup-run]]

The time complexity is O(1) per rack and the extra space is O(1).

Common mistake: using the single pile rule `n % (k + 1)`, or forgetting the case `k = 1`.

**Split the board into two equal parts, and copy the other player.**
