**Write the part of the script after `read -r n`** that prints each student's total and average.

Each student line has three marks with **exactly three digits** each (`75` is typed as `075`, `8` as `008`), then the name, which may have several words.

For each of the `n` students print one line:

`NAME: total T, average Q.R`

`T` is the sum of the three marks. `Q.R` is `T / 3` with **one digit** after the point, **cut off, not rounded** (`200 / 3` gives `66.6`). The name must stay exactly as typed.

After all students, print `Class total: S`, the sum of all the totals. All printed numbers have no zeros in front (zero itself is `0`).
