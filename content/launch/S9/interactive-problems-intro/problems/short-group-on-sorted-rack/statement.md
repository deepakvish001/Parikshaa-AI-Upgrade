A godown rack has slots `1` to `n` in one row. Cartons stand in it sorted by product code. Cartons of one code stand together, and every code has exactly `k` cartons, except **one code that has fewer** (but at least one). Codes are positive and increase along the rack; they need not be consecutive.

You cannot see the rack. Call `ask(i)` to get the code in slot `i`. **Find the code with fewer cartons and the first slot where it stands.** Let `g` be the number of different codes, that is `n / k` rounded up. You may call `ask` at most `2 * ceil(log2(g)) + 1` times; one call more and the program prints `Too many questions` and stops.

Write the function `shortRun(n, k)` (in Python and C: `short_run`) that returns the code and its first slot.
