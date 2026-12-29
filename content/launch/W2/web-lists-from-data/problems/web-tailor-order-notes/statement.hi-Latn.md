**`script.js` likho** taaki order cards sort/hide hon aur koi note idhar udhar na ho. `data.js` ke `ORDERS` me, aane ke order me (fixed).

**Card.** `#orders` me dikhne wale har order ka `<li>`, urgent ho to class `urgent`. Usme:

- `<h2>`: `Order 41: Meera Joshi`, `<p>`: `Silk blouse, due 14 Nov` (`dueText`).
- Khaali text field, label `Note for Salma, order 41`.
- Checkbox, label `Cut, order 41`, unticked.

**Order.** `#sort`: `came` (`ORDERS` jaisa, shuru me), `due` (pehli date upar), `customer` (A se Z). Barabar wale aane ke order me.

**Hide.** `#urgent` tick ho to `#orders` me sirf urgent orders, `#sort` ke hisaab se.

**Typed aur ticked** `ORDERS` me nahi. Wo har `#sort` / `#urgent` change me apne order ke saath, hide hone par bhi. Meera Joshi ke do orders `41` aur `45`, har ek ka apna note.

**Example.** Order `42` (doosre card) me `Chest 38` type karke customer se sort karo. Ab pehla, `Chest 38` ke saath. Baaki khaali.
