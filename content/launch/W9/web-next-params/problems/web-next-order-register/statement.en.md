The stalls of the fair write their orders into one register. The page `/orders` shows only the first five.

**Finish `app/orders/page.tsx`: five orders a page, and one hall at a time.** The address says what to show, such as `/orders?hall=Silk&page=2`.

- `page` counts only when it is a whole number from 1 on, written in digits alone. Anything else, such as `abc`, `0`, `-2`, `2.5`, `1e1` or nothing, means page 1.
- A page past the end shows the **last** page.
- `getOrders(hall)` gives the orders of one hall, `getOrders()` gives all. An empty `hall` means all halls.
- A key that is given twice counts as not given.
- Under the list stands `Page 2 of 5` between the links `Previous` and `Next`. The first page has no `Previous`, the last no `Next`.
- These links keep the hall and always name the page: `/orders?page=1`, or `/orders?hall=Silk&page=2` with the hall first. They also work for a hall like `Dye & Print`.
- A hall without orders shows only `No orders`: no list, no page line, no such links.

Heading, hall menu and the look of an order stay as they are.

**Example.** `/orders?page=99` shows the orders 121 to 123 and `Page 5 of 5`. `Previous` leads to `/orders?page=4`.

The class `pager` suits the line with the links.
