A bench has `n` seats in one row. Each seat is empty (`.`) or has a person of type `A`, `B` or `O`. The string `s` shows the bench now.

In one move, **one person goes exactly 2 seats to the left or to the right**. The new seat must be on the bench and empty. The person may pass over whoever sits in between.

The bench must look like the string `t`. People of the same type look the same.

**Find the fewest moves that turn `s` into `t`, or print `-1` if it cannot be done.**

Write the function `fewestMoves(s, t)` (in Python and C: `fewest_moves`).
