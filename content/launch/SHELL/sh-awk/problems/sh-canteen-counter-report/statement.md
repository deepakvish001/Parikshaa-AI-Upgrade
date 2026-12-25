The college canteen has several counters. Every bill is a line `counter item amount`. A negative amount is a refund.

**Write the function `report`.** It gets one file name, `$1`, with the bills. For every counter print one line:

`counter bills=B net=N top=ITEM:A`

- `B` is the number of bill lines of that counter and `N` is the sum of their amounts.
- `ITEM:A` is the bill with the largest amount at that counter. It can be negative. If two bills have the same largest amount, take the earlier one.
- Counters are printed in the order of their first bill.

After them print `ALL bills=Q net=S` for the whole file. The file can be empty; then only this last line is printed, with zeros.
