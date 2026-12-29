Find for how many minutes in all each courier holds the single phone.

- There are `n` couriers with tokens `1` to `n`. Courier `i` is inside from minute `l_i` up to minute `r_i`.
- At every moment the phone is with the courier **with the smallest token among those inside**.

So a courier who enters with a smaller token takes the phone at once. When the holder leaves, it passes to the next smallest token inside. When nobody is inside, it lies on the desk.

**For each courier, find the total minutes they hold the phone.**

Write the function `phoneMinutes(visits)` (in Python and C: `phone_minutes`).
