A hall has `r` rows with `c` seats in each row, and every seat is taken.

- First they sit **row by row**: roll numbers `1` to `c` fill the first row from left to right, the next `c` fill the second row, and so on.
- Then they sit **column by column**: roll numbers `1` to `r` fill the first column from front to back, the next `r` fill the second column, and so on.

**Count the people who sit in exactly the same seat both times.** There are `t` separate halls to answer.

Write the function `sameSeats(r, c)` (in Python and C: `same_seats`) that returns this count for one hall.
