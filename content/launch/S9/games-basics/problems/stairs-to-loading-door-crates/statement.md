`n` shelves stand in a row, numbered `1` to `n` from the door. Shelf `i` holds `a[i]` crates. Two players take turns. In one turn a player picks a shelf `i > d`, takes any number `c ≥ 1` of its crates and moves them to shelf `i - d`. Crates on shelves `1` to `d` never move again. The player who cannot move loses. Both play as well as they can.

**Find a winning first move for the player who starts: the smallest shelf number `i` from which such a move exists, and the number `c` of crates to move.** A winning move is one after which the other player surely loses. If there is none, print `-1`.

Write the function `winningShift(d, a)` (in Python and C: `winning_shift`) that returns the shelf and the count, or `-1` and `-1`.
