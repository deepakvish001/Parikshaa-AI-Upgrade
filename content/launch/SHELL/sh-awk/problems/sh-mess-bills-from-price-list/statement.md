**Write the function `bills`** that prints each student's total and the number of orders with no price.

It gets two file names: `$1` is the price list (lines `item price`) and `$2` is the orders (lines `student item qty`).

For every student print `student total missing` on one line.

- `total` is the sum of `price * qty` over the student's orders of listed items.
- `missing` is the number of that student's order lines whose item is not in the price list.
- Students are printed in the order of their first order line.
- If an item has several price lines, the last one counts.
- A price can be `0`. A free item is still a listed item.
- The price list can be empty.
