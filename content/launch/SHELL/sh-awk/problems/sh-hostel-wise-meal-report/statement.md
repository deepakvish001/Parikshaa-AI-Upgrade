A common mess serves several hostels. It has a rate list (`meal rate`), a register of students (`roll hostel`) and a log of swipes (`roll meal`).

A swipe is **good** if its roll is in the register and its meal is in the rate list. Every other swipe is rejected.

**Write the function `hostels`.** It gets three file names: `$1` rates, `$2` register, `$3` swipes. For every hostel with at least one good swipe, print `hostel eaters meals amount`:

- `eaters` is the number of different rolls that made a good swipe.
- `meals` is the number of good swipes.
- `amount` is the sum of their rates.

Lines go from the largest amount to the smallest. Equal amounts go by hostel name in dictionary order. After them print `rejected K`, the number of rejected swipes. Any of the three files can be empty.
