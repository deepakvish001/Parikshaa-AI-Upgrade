There are `n` counters in a row. Counter `i` has `balance[i]` rupees. A negative number means the counter is **in the red**.

While some counter is in the red, **any one** such counter is picked. Let its balance be `x`, with `x < 0`.

- The picked counter's balance becomes `-x`.
- Each of its neighbours (the counter just before it and the counter just after it, if they exist) gets `x` added, so it goes down by `-x`.

This always stops, and neither the number of picks nor the final balances depend on which counter is picked each time.

**Find the number of picks and the final balances.**

Write the function `settle(balance)` that returns a list of `n + 1` numbers: the number of picks, then the final balance of every counter from left to right.
