A truck brought parcels `1` to `n` to your godown. Every parcel came from some sender, but the labels are coded and you cannot read them. A scanner can only compare: `ask(i, j)` returns `1` if parcels `i` and `j` (two different parcels) have the same sender and `0` if not.

**Find out whether one sender sent more than half of the parcels.** If yes, return the smallest parcel number of that sender and how many parcels that sender has. If not, return `0 0`.

You may call `ask` at most `2 * (n - 1)` times. A further call prints `Too many questions` and stops the program.

Write the function `bigSender(n)` (in Python and C: `big_sender`).
