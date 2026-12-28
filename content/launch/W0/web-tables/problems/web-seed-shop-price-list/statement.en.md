A seed shop writes its prices on a board. Farmers cannot compare two prices at a glance: `₹112.25` and `₹40.5` start at the same edge, and every cell carries its unit. **In `index.html`, clean up the table so that the digits of a column stand under each other.** `style.css` is ready and has a class for it: `num`.

Rules:

- Units go into the headers, once: `Packet (g)`, `Price (₹)`, `Stock (packets)`. The first header stays `Seed`.
- The cells under them hold only the number: no `g`, no `₹`, no `packets`.
- Every price has two digits after the point, so `₹35` becomes `35.00`.
- Every number cell has `class="num"`, and so does the header above it. That is 15 cells and three headers.
- `Seed` and the five names below it are words. They stay on the left, without the class.
- No value and no order changes.

Example: the first row now reads `Okra`, `50`, `35.00`, `120`. In the price column, the point of `35.00` stands exactly above the point of `28.50`.
