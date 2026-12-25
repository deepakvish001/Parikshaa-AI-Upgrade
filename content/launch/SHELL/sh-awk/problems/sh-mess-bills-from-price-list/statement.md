The hostel mess keeps a price list in one file and the orders of the day in another. A price line is `item price`. An order line is `student item qty`.

**Write the function `bills`.** It gets two file names: `$1` is the price list and `$2` is the orders. For every student print `student total missing` on one line.

- `total` is the sum of `price * qty` over the student's orders of listed items.
- `missing` is the number of that student's order lines whose item is not in the price list.
- Students are printed in the order of their first order line.
- If an item has several price lines, the last one counts.
- A price can be `0`. A free item is still a listed item.
- The price list can be empty.
