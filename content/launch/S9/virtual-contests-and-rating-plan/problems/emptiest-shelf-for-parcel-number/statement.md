For each question `t`, find which shelf receives new parcel number `t`.

- There are `n` shelves, numbered from 1. Shelf `i` already holds `a[i]` parcels.
- New parcels, numbered 1, 2, 3, and so on, arrive one at a time. Each goes to the shelf with the **fewest** parcels at that moment. On a tie, the smallest shelf number wins. No parcel is removed.
- There are `q` questions. They are independent: each starts from the same `a`.

**For every `t`, find the shelf that receives new parcel `t`.**

Write the function `shelfOf(a, asks)` (in Python and C: `shelf_of`) that returns one shelf number per question, in order.
