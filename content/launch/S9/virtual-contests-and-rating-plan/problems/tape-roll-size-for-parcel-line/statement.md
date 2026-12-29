Choose one roll length `L` so that the total cost of taping all parcels is smallest.

- `n` parcels are sealed in a fixed order. Parcel `i` needs `a[i]` metres of tape in one piece.
- `L` is a whole number, at least the largest `a[i]`.
- The first roll is loaded before parcel 1. If the tape left is enough for the next parcel, it is used. If not, the rest is thrown away and a new roll is loaded. Parcels are never reordered.
- A roll costs `L + F` rupees. The roll holder costs `H × L` rupees once.
- With `r` rolls the total is `r × (L + F) + H × L`.

**Find the smallest total, and the smallest `L` that gives it.**

Write the function `bestRoll(n, F, H, a)` (in Python and C: `best_roll`) that returns the two numbers.
