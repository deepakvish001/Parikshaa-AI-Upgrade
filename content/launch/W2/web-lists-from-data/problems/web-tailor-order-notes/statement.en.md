Master ji cuts the cloth, and Salma stitches it by his notes. **Write `script.js`** so that cards can be sorted and hidden and no note gets mixed up. The orders are in `ORDERS`, in `data.js`, as they came (a fixed file).

**A card.** `#orders` has one `<li>` for each order shown, with the class `urgent` if the order is urgent. In it:

- An `<h2>`: `Order 41: Meera Joshi`, and a `<p>`: `Silk blouse, due 14 Nov` (the `dueText`).
- An empty text field with the label `Note for Salma, order 41`.
- A checkbox with the label `Cut, order 41`, not ticked.

**The order.** The select `#sort` has the values `came` (as in `ORDERS`, chosen at the start), `due` (earliest date first) and `customer` (A to Z). Equal ones stay as they came.

**Hiding.** While the box `#urgent` is ticked, only cards of urgent orders are in `#orders`, sorted as `#sort` says.

**What is typed and ticked** is not in `ORDERS`. It stays with its order through every change of `#sort` and `#urgent`, also while hidden. Meera Joshi has two orders, `41` and `45`, each with its own note.

**Example.** Master ji types `Chest 38` for order `42`, the second card, and sorts by customer. It is now first, still with `Chest 38`. The other notes are empty.
