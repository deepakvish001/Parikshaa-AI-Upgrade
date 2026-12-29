**Write `script.js`** so that order cards can be sorted and hidden and no note gets mixed up. `ORDERS` in `data.js` holds the orders as they came (fixed).

**A card.** `#orders` has one `<li>` per order shown, with class `urgent` if urgent. In it:

- An `<h2>`: `Order 41: Meera Joshi`, and a `<p>`: `Silk blouse, due 14 Nov` (that is `dueText`).
- An empty text field with the label `Note for Salma, order 41`.
- A checkbox with the label `Cut, order 41`, not ticked.

**Order.** `#sort` has values `came` (as in `ORDERS`, chosen at the start), `due` (earliest date first) and `customer` (A to Z). Equal ones stay as they came.

**Hiding.** While `#urgent` is ticked, only cards of urgent orders are in `#orders`, sorted as `#sort` says.

**What is typed and ticked** is not in `ORDERS`. It stays with its order through every change of `#sort` and `#urgent`, also while hidden. Meera Joshi has two orders, `41` and `45`, each with its own note.

**Example.** `Chest 38` is typed for order `42`, the second card, then sorted by customer. It is now first, still with `Chest 38`. Other notes are empty.
