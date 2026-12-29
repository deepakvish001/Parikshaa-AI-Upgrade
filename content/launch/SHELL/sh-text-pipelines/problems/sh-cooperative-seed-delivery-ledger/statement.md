**Write the function `ledger`** that compares a member roster with a delivery log and prints three groups.

`ledger roster log` gets the two file names as `$1` and `$2`. The **roster** has one line `id name` per member. The **log** has one line `id kg` per sack delivery. A member may deliver many times or never, and some ids in the log are not on the roster.

Print, one group after the other:

1. `GOT id name total` for every member with at least one delivery. The largest total comes first; for equal totals, the smaller id number.
2. `NONE id name` for every member with no delivery, by id number.
3. `GUEST id total` for every id in the log that is not on the roster, **once** per id, by id number.

The script around the function is written for you. It puts the two lists into two files and calls `ledger`.
