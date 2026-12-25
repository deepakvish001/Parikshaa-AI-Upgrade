Courier `i` (tokens are numbered `1` to `n`) is inside the godown from minute `l_i` up to minute `r_i`. The godown has one phone. At every moment it is with the courier **with the smallest token among those inside**.

So a courier who enters with a smaller token takes the phone at once. When the holder leaves, the phone passes to the next smallest token inside. When nobody is inside, the phone lies on the desk.

**For each courier, find for how many minutes in all they hold the phone.**

Write the function `phoneMinutes(visits)` (in Python and C: `phone_minutes`).
