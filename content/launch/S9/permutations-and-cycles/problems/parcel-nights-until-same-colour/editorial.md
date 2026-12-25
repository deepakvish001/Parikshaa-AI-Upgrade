## Problem

**For every starting shelf, find how many nights pass before the parcel stands on that shelf's colour again.**

```text
Input       Output
5           2 3 1 1 1
2 3 1 5 4
1 2 1 3 3
```

The shelves 1, 2, 3 form a ring with colours 1, 2, 1, and shelves 4, 5 form a ring of one colour. Each answer is the distance, going forward in the ring, to the next shelf of the same colour.

## Understand The Problem

- `p[i]` says where the parcel of shelf `i` goes in one night. It is a permutation.
- The colour belongs to the shelf, not to the parcel.
- The answer is at most the size of the ring.

> **Note:** A colour found in another ring is useless, because a parcel never leaves its ring.

## Coming Up With The Solution

### Example 1: one ring with a wrap

Take a ring of 4 shelves with colours 5, 7, 5, 9. Place 0 (colour 5) finds colour 5 at place 2, so 2 nights. Place 2 finds it again only at place 4, which is place 0 of the next round, so 2 nights. Places 1 and 3 have a colour of their own, so 4 nights each.

**Why this example?** The answer of place 2 lies past the end of the ring, so one round is not enough.

### Brute force

Move each parcel night by night until the colour matches. With one ring of 50000 different colours that is about 2.5 · 10^9 moves.

### Optimal

Because `p` is a permutation, following it from any shelf returns to the start, so the shelves split into separate rings. Write one ring as a list and imagine it twice in a row. Scan it from right to left and keep, for every colour, the latest index where it was seen. For an index in the first round, the stored index of its colour is the next match ahead, and the difference is the answer. The second round guarantees that a match has been stored. Every shelf is touched a constant number of times.

## Writing The Solution

Read the input, call `returnTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:parcel-nights-until-same-colou-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: scanning a ring only once, which misses every match that wraps around.

**A permutation is just a set of rings, and a doubled list turns a ring into a straight line.**
