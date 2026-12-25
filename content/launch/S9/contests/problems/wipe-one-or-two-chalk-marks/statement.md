After practice, Kiran and Manpreet play a game on `n` mats. A number `a_i` is chalked on mat `i`, written **in binary**. Every `1` digit is called a mark.

The players take turns. In one turn a player picks one mat and changes **one or two** of its marks from `1` to `0`. Which marks he picks is his choice. A player who finds no mark on any mat loses.

Kiran moves first and both play as well as possible.

**Count Kiran's winning first moves: the first moves after which he wins. Two moves are different if they use different mats or wipe different sets of marks.** If Kiran cannot win, the count is `0`.

Write the function `winningMoves(n, a)` (in Python and C: `winning_moves`).
