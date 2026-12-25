Each hostel block writes a night-mess register: a file whose first line is the block's title and whose other lines are student names, one line for each plate. File names may hold spaces.

**Write the function `report FILE RATE`.** `RATE` is the price of one plate in rupees.

- No file called `FILE`: print `FILE: missing` and return `2`.
- The register has only its title: print `T: no plates` and return `1`.
- Otherwise print `T: P plates, Rs R, first F, last L` and return `0`.

`T` is the title with small letters turned into capitals. `P` is the number of plates, `R` is `P` times `RATE`, `F` is the first name and `L` the last name. Keep every space of titles, names and file names, and keep `*` as `*`. Write `plates` even when `P` is 1.

The script calls `report` for each file the warden asks about. At the end it prints how many calls returned 0, 1 and 2.
