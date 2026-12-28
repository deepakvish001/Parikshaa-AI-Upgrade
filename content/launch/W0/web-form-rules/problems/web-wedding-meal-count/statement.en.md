Guests tell the kitchen how many plates to keep for them. A brown bar stays at the lower edge of the screen, but it stands outside the form, and today its two buttons do nothing.

**Change the bar in `index.html`** so that its phone field and its two buttons work for the form `meals`. The bar stays outside both forms, with all three parts in it. Keep every label, `id`, `name`, `value` and button text.

- **Send the count** sends the fields of `meals` together with Phone number. All four are `required`: while one is empty, the browser holds the count back.
- **Save draft** sends the same fields as they are, also when some or all of them are empty.
- **The Enter key**, pressed in any of the four fields, does the same as Send the count. You may change the order of the two buttons.

The page has a second form, `wishes`. It works, and it must not send anything to the kitchen.

`kitchen.js` is ready. It shows under **At the kitchen** what arrived.

**Example.** `Kulkarni`, `4` veg plates, `2` Jain plates and `9822011345`, then Send the count: the kitchen shows `Count received` and all four values. With only `Kulkarni` and `4`, Save draft shows `Draft saved`, and Send the count is held back.
