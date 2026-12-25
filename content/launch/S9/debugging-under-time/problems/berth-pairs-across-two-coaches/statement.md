On the night train, a radio quiz picks winning pairs. There are `n` passengers. Passenger `i` sits in coach `coach[i]` on berth number `berth[i]`. Berth numbers repeat from coach to coach, and tickets on a waiting list can even share a berth in the same coach.

Two passengers form a **winning pair** if they are in **different coaches** and their berth numbers differ by **exactly** `d`. When `d = 0`, this means the same berth number. Each pair of passengers counts once.

**Count the winning pairs.**

Write the function `friendPairs(n, d, coach, berth)` (in Python and C: `friend_pairs`) that returns the count.
