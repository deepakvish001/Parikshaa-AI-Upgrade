**Change `components/order-form.tsx`** so that the buttons show that an order of blood bags is being sent. Today the page says nothing, so people press again; last week 24 bags came instead of 12.

The form sends well, and `app/actions.ts` is ready. Change `components/order-form.tsx`, so that the buttons show what is going on:

- **While the form is being sent**, the button that was pressed says `Sending…` (with one `…` character). The other button keeps its words.
- In that time neither button can be pressed. Two quick clicks are one order.
- **When it is done**, both buttons have their own words again and can be pressed, and the list shows the order.
- When the browser refuses the form, because **Bags** is empty, nothing is being sent. So nothing changes.

The two buttons differ by their `name` and `value`: the action reads `kind` to know which one it was. Keep that.

**Example.** The list has `O+: 12 bags (ordered)`. Choose `O-`, type `3` and press **Order now**. The buttons are now `Sending…` and `Keep as draft`, both disabled. A moment later the list has `O-: 3 bags (ordered)` too, and the first button says `Order now` again.
