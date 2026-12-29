**Write the function `report FILE RATE`** that summarises one mess register and returns a status.

The file's first line is the block's title; each other line is a student name, one per plate. `RATE` is the price of a plate in rupees. File names may hold spaces.

- No file called `FILE`: print `FILE: missing`, return `2`.
- Only a title: print `T: no plates`, return `1`.
- Otherwise print `T: P plates, Rs R, first F, last L`, return `0`.

`T` is the title with small letters turned into capitals. `P` is the number of plates, `R` is `P` times `RATE`, `F` the first name, `L` the last. Keep every space of titles, names and file names, and keep `*` as `*`. Write `plates` even when `P` is 1.

The script calls `report` for each file the warden asks about, then prints how many calls returned 0, 1 and 2.
