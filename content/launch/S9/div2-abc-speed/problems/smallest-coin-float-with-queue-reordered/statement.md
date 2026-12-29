`n` passengers are waiting, and every one of them gets served. A drawer holds coins.

For passenger `i`, you first put `give[i]` coins on the counter from the drawer. Only then the passenger hands over `take[i]` coins, which go into the drawer. The drawer can never hold less than zero coins.

You may call the passengers in **any order**.

**Find the smallest number of coins the drawer must hold at the start, so that everyone can be served.**

Write the function `smallestFloat(n, give, take)` (in Python and C: `smallest_float`) that returns this number.
