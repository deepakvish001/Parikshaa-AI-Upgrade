A ticket counter hands out tokens numbered `1` to `n` in a shift. The clerk then types `m` numbers into the display to call people. The same number may be typed again, and a typing slip may give a number that is not a token at all (`0`, or larger than `n`).

**For each shift, print how many tokens were never called, and the smallest such token.** If every token was called, print `0 -1`.

Note that `n` can be as large as a billion, even though only a few numbers are typed.

Write the function `neverCalled(n, calls)` (in Python and C: `never_called`) for one shift.
