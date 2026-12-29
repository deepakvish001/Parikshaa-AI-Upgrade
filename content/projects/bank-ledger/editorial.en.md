## Two rows, and never a balance

A column `balance` that goes up and down forgets how it got there. When it is wrong, it is wrong without a trace. In a ledger nothing is changed, rows are only added, and each movement has two of them: 700 less here, 700 more there. A balance is a sum. And because every pair makes 0, all rows together make 0. If one day they do not, something wrote half a movement.

Even money from outside keeps this rule. It comes from `cash`, an account like any other that happens to go below 0. The special case is one row in a table, and not an `if` in the code.

## Remember the 31st

"Add one month to the last day" works until February. From 31 January you come to 28 February, and from there to 28 March, and the 31st is lost for ever. So keep the first day beside the next one. The month comes from the last run, the day of the month from the first, cut to the length of the month.

Look at what your language does by itself. One quietly turns 31 February into 3 March, the other throws an error. Neither is what the landlord expects.

## Late, but in order

When the server was away, or the calendar jumps by 100 days, many transfers are due. If you take them one by one and run each to its end, the rent of April is paid before the salary of February has come, and it fails for no reason. Always ask for the **earliest** due one of all, run it, set its next day, and ask again. Then a jump of 100 days gives the same book as 100 single days, and that is a fine way to test it.

A run that fails is also a fact: it is written down with its day. If you leave it due, it is the earliest again and again, and nothing after it ever runs.

## The key goes first

A phone sends the same request again because it heard nothing. By now the day in `on` may be in the past, or the money may be spent. If you check those first, a transfer that was made gets the answer "not possible". Look for the key before anything else, and in the **same** go in which you write it. Keep what was asked beside it, so that a key used for something else is caught and not answered with somebody's old transfer.
