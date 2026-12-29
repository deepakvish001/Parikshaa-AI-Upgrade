A frame runs from point `0` to point `L`. There are `n` fixed pieces: piece `i` covers the frame from `l` to `r`, and cannot be moved or cut.

You want one chain of pieces, where the first piece starts at `0`, the last one ends at `L` or beyond, and each piece is tied to the next. **Two pieces can be tied only if the length of frame covered by both is at least `k`.**

**Find the fewest pieces in such a chain, or `-1` if no chain is possible.** A chain of one piece needs no knot.

Write the function `fewestPieces(L, k, l, r)` (in Python and C: `fewest_pieces`).
