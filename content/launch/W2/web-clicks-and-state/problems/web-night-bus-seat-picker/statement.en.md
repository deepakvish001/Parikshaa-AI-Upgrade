**Write `script.js`** so that a passenger can pick seats and let them go, at most three.

The page has twelve buttons `.seat`, `A1` to `C4`. Three are sold and `disabled`; leave them. A seat costs `₹260`.

**A click on a free seat** picks it; a click on a picked seat frees it. A picked seat has `aria-pressed="true"`, every other `aria-pressed="false"`; `style.css` colours by this.

**The line `#summary`**

- No seat: `No seat picked`
- One seat: `1 seat: B3. Total ₹260`
- More: `2 seats: A1, B3. Total ₹520`

Seats are named in bus order (`A1`, `A2`, … `C4`), **not** in click order.

**The limit**

- With three seats picked, a click on a fourth changes no seat and not the summary. `#message` says `You can pick at most 3 seats`.
- As soon as a click does pick or free a seat, `#message` is empty again.
- After one seat is let go, another can be picked.

It must work with the keyboard too: the buttons give you that if you listen for the right event. (The bus goes to Nashik.)
