At a ticket window, `n` passengers are waiting, and every one of them gets served. The window deals only in coins.

For passenger `i`, the clerk must first put `give[i]` coins on the counter from the drawer. Only then the passenger hands over `take[i]` coins, which go into the drawer. The drawer can never hold less than zero coins.

The clerk may call the passengers in **any order** he likes.

**Find the smallest number of coins the drawer must hold at the start, so that everyone can be served.**

Write the function `smallestFloat(n, give, take)` (in Python and C: `smallest_float`) that returns this number.
