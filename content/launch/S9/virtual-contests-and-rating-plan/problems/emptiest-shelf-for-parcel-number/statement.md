A godown has `n` shelves, numbered from 1. Shelf `i` already holds `a[i]` parcels. New parcels arrive one at a time. Each new parcel is put on the shelf that holds the **fewest** parcels at that moment. If several shelves are tied, it goes to the one with the smallest number. No parcel is ever removed.

The new parcels are numbered 1, 2, 3, and so on. You get `q` questions. Each question is a number `t`, and **you must find the shelf that receives new parcel `t`**. The questions are independent: every one starts from the same `a`.

Write the function `shelfOf(a, asks)` (in Python and C: `shelf_of`) that returns one shelf number for each question, in the given order.
