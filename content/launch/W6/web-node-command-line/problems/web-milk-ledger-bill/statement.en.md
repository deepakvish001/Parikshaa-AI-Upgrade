A house notes every morning's milk in a ledger, one line a day: the date, then the litres. At the end of the month someone has to add it up. **Finish `milk.js`** so that the ledger does it itself.

```
node milk.js ledger.txt
```

prints exactly these three lines. A litre costs **₹60.50**, and the rupees always have two decimals:

```
Days: 3
Litres: 6
To pay: ₹363.00
```

**The words after `node milk.js`**

- First the ledger's file. If it is `-`, the ledger comes from standard input.
- Then, if the user wants, `--out bill.json`: the bill is also written to that file as JSON, `{"days": 3, "litres": 6, "rupees": 363}`.

**The ledger**

- A right line is a date like `2026-11-04`, one space, and a number of litres such as `2` or `1.5`. Empty lines do not count.
- If any line is wrong, there is **no bill**: nothing on standard output, no file written. Every wrong line is named on **standard error** as `line 2: two litres` (its number in the file, counted from 1, and its text), and the exit code is **2**.

**A file that cannot be read:** one line on standard error, `cannot read october.txt`, and exit code **1**. A right bill ends with exit code **0**.

Litres and rupees must be exact: 0.1 and 0.2 litres are 0.3 litres.
