There are `m` hours, numbered `1` to `m`. In hour `h` you need **at least** `need[h]` nurses.

There are `n` nurses. Nurse `i` can come only for the fixed block of hours from `l[i]` to `r[i]`, both included. If you call her, she stays for the whole block.

**Find the fewest nurses you must call so that every hour has enough of them.** If even all `n` are not enough, print `-1`.

Write the function `fewestNurses(need, blocks)` (in Python and C: `fewest_nurses`).
