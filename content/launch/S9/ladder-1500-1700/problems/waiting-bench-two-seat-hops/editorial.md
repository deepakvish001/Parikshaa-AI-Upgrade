## Problem

**Turn the bench `s` into the bench `t` with the fewest two-seat moves, or say it cannot be done.**

```text
Input        Output
AB.O.A....   6
..AB...O.A
```

A goes from seat 0 to seat 2 (1 move) and B from seat 1 to seat 3 (1 move). O goes from seat 3 to seat 7 and the other A from seat 5 to seat 9, 2 moves each. The total is 6.

## Understand The Problem

- Seats are numbered from 0 in this explanation.
- A patient may pass over another one, but only over one seat.
- Two patients of the same group are interchangeable.

> **Note:** A move never changes the parity of a seat number. So even and odd seats never mix.

## Coming Up With The Solution

### Example 1: two patients on even seats

Take s = A.B.. and t = ..A.B. Even seats of s read A, B and even seats of t read A, B. A moves from 0 to 2, B from 2 to 4, which is 1 move each, so 2 moves in all.

**Why this example?** The order matches, so both patients can simply shift right, the right one first.

### Brute force

Search every bench state with a breadth first search. The number of states grows exponentially, so it works only for tiny benches.

### Optimal

Look at the even seats alone. There a move is one step into a free neighbour, so patients can never pass each other. The letters must read the same in s and t. Then the k-th patient goes to the k-th place, and each move covers 2 seats, so add half the distance. Do the same for the odd seats.

## Writing The Solution

Read the input, call `fewestMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:waiting-bench-two-seat-hops-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: checking only the number of patients of each group. The order matters too.

**Ask what a move cannot change, then check exactly that.**
