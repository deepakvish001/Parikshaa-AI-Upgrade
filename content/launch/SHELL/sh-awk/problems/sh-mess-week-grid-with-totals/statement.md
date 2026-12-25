The mess writes its week as a long ledger. A line `day item plates` says how many plates went out. A negative number means plates came back. A price list holds `item price`.

**Write the function `grid`.** It gets two file names: `$1` the price list and `$2` the ledger. Print a comma separated table.

- First line: `item`, then the days in the order they first appear in the ledger, then `plates` and `money`.
- One row for each item of the ledger, in dictionary order of the item: the name, one cell per day, the item's total plates, and total plates times its price.
- A cell is the sum of the plates for that item and day. It is `-` only if the ledger has no line for that pair. A sum of `0` is printed as `0`.
- Last line: `TOTAL`, the sum of each day, the sum of all plates and the sum of all money.
