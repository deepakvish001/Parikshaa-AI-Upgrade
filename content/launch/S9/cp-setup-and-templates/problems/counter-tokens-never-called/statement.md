Tokens are numbered `1` to `n`, and `m` numbers are called. The same number may be called again, and a slip may give a number that is not a token at all (`0`, or larger than `n`).

**For each shift, print how many tokens were never called, and the smallest such token.** If every token was called, print `0 -1`.

Note that `n` can be as large as a billion, even though only a few numbers are typed.

Write the function `neverCalled(n, calls)` (in Python and C: `never_called`) for one shift.
