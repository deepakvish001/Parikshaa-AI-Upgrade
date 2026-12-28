A phone may book at most three seats on the night bus to Nashik. **Write `script.js`** so that a passenger can pick seats and let them go again.

The page has twelve buttons `.seat`, `A1` to `C4`. Three of them are sold and `disabled`; leave them alone. A seat costs `₹260`.

**A click on a free seat**

- If the seat is not picked, it becomes picked. If it is picked, it is free again.
- A picked seat has `aria-pressed="true"`, and every other seat has `aria-pressed="false"`. The colours in `style.css` follow this.

**The line `#summary`**

- With no seat: `No seat picked`
- With one seat: `1 seat: B3. Total ₹260`
- With more: `2 seats: A1, B3. Total ₹520`

The seats are named in the order of the bus (`A1`, `A2`, … `C4`), **not** in the order of the clicks.

**The limit**

- With three seats picked, a click on a fourth changes nothing: no seat and not the summary. `#message` says `You can pick at most 3 seats`.
- As soon as a click does pick or free a seat, `#message` is empty again.
- After one seat is let go, another one can be picked.

It must work with the keyboard too: the buttons already give you that, if you listen for the right event.
