Master ji kapda kaat-te hain, aur Salma unke notes dekh kar silti hai. **`script.js` likho** taaki cards sort aur hide ho sakein, aur koi note idhar-udhar na ho. Orders `data.js` ke `ORDERS` me hain, jaise aaye waise (file fixed hai).

**Ek card.** `#orders` me dikhne wale har order ka ek `<li>` hai, aur order urgent ho to us par class `urgent` hai. Usme:

- Ek `<h2>`: `Order 41: Meera Joshi`, aur ek `<p>`: `Silk blouse, due 14 Nov` (yaani `dueText`).
- Ek khaali text field, label `Note for Salma, order 41`.
- Ek checkbox, label `Cut, order 41`, bina tick ke.

**Order.** `#sort` select ki values hain `came` (jaise `ORDERS` me, shuru me yahi chuna hai), `due` (sabse pehli date sabse upar) aur `customer` (A se Z). Barabar wale jaise aaye waise rehte hain.

**Hide karna.** Jab tak `#urgent` box par tick hai, `#orders` me sirf urgent orders ke cards hain, `#sort` ke hisaab se sort kiye hue.

**Jo type aur tick kiya** wo `ORDERS` me nahi hai. `#sort` aur `#urgent` ke har badlaav me wo apne order ke saath rehta hai, hide hone par bhi. Meera Joshi ke do orders hain, `41` aur `45`, dono ka apna note.

**Example.** Master ji order `42`, yaani doosre card, ke liye `Chest 38` type karte hain aur customer se sort karte hain. Ab wo pehla hai, ab bhi `Chest 38` ke saath. Baaki notes khaali hain.
