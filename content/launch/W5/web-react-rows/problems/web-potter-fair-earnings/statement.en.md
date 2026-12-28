Ramzan sells clay pots at a three-day fair. Each evening he wants one table: what went, and what it brought in. **Write the component `FairEarnings` in `fair-earnings.jsx`.** The other files are fixed. The buttons above the table choose the day, and your component gets that day's name as `day` and its list as `sales`.

- The `caption` is the day. The head has Item, Price, Sold, Earned, as now.
- The body (`tbody`) has **one row for each sale**, in the order of the list. The item is a row heading, `<th scope="row">`. Then come three cells: `₹5`, `120` and `₹600`. Earned is price times sold. An item with 0 sold keeps its row and shows `₹0`.
- The foot (`tfoot`) has **one row**: the row heading `Total`, a cell with the id `pieces` for all pieces sold, and a cell with the id `earned` for all the money.
- On a day with no sales there is **no table**. A paragraph with the class `empty` says `Nothing sold on Monday`, with the name of that day.

Write amounts without commas.

**Example.** On Saturday the row of Water pot has `₹150`, `4`, `₹600`. The foot says `Total`, `130`, `₹1680`.
