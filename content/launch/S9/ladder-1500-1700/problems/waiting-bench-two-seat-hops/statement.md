A long bench outside the lab has `n` seats in one row. Each seat is empty (`.`) or has a patient with blood group `A`, `B` or `O`. The string `s` shows the bench now.

In one move, **one patient goes exactly 2 seats to the left or to the right**. The new seat must be on the bench and empty. The patient may pass over whoever sits in between.

The nurse wants the bench to look like the string `t`. Patients of the same blood group look the same to her.

**Find the fewest moves that turn `s` into `t`, or print `-1` if it cannot be done.**

Write the function `fewestMoves(s, t)` (in Python and C: `fewest_moves`).
