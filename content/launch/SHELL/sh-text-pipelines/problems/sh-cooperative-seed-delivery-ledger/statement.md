A farmers' cooperative keeps two lists for the Baisakhi season. The **roster** has one line `id name` for every member. The **log** has one line `id kg` for every sack delivery. A member may deliver many times or never, and some ids in the log belong to nobody on the roster.

**Write the function `ledger`.** `ledger roster log` gets the two file names as `$1` and `$2`, and prints three groups, one after the other:

1. `GOT id name total` for every member with at least one delivery. The largest total comes first; for equal totals, the smaller id number.
2. `NONE id name` for every member with no delivery, by id number.
3. `GUEST id total` for every id in the log that is not on the roster, **once** per id, by id number.

The script around the function is written for you. It puts the two lists into two files and calls `ledger`.
