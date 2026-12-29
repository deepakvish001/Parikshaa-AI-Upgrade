Rotate a ring of shelves by `s` places so that the total steps to carry all parcels to their doors is smallest.

- A ring has `n` places numbered 1 to `n`; place `n` is next to place 1.
- There are `n` shelves, one parcel on each. The parcel on shelf `i` belongs to the door at place `d[i]`. Several may share a door.
- You turn the ring once by `s` places, `0 ≤ s < n`. Then shelf `i` stands at place `((i - 1 + s) mod n) + 1`.
- Each parcel then goes to its door along the circle by the shorter way. One place to the next is 1 step.

**Choose `s` with the smallest total steps.** On a tie, take the smallest `s`.

Write the function `bestTurn(n, d)` (in Python and C: `best_turn`) that returns the total and `s`.
