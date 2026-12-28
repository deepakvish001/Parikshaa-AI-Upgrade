## The idea

Between sending and the answer the page is in a state of its own: **waiting**. One function switches it on and off, and it is called at two places only: just before `sendOrder`, and at the start of `done`.

## Step by step

**1. One function for the button.**

```js
function setSending(sending) {
  button.disabled = sending;
  button.textContent = sending ? "Sending…" : "Send order";
}
```

**2. One way out.** Listen to `submit` on the form. A click and Enter both come through there. While the form's send button is disabled, the browser does not send the form with Enter either, so this one line stops both.

**3. Understand the order of time.** `sendOrder` returns at once. Your function runs half a second later:

```js
sendOrder(order, (error, number) => {
  setSending(false);
  // …
});
```

`setSending(false)` stands before the `if`, so the button comes back after both kinds of answer. Only an accepted order empties the form.

**4. Take care of the focus.** In Chrome a button that becomes disabled loses the focus. So put it back: on the button for a second try, or in `Your name` for the next order.

## Common mistakes

- **Only changing the words.** `Sending…` looks right, but a double click brings `Orders at the counter: 2`.
- **An Enter handler of its own.** The disabled button stops clicks, but your `keydown` code does not ask the button. Enter twice, two orders.
- **The button comes back only after success.** With PIN code `194101` it says `Sending…` for ever.
- **`form.reset()` right after the call.** It runs before the answer. If the order comes back, the person types everything again.

On a real site the server must also refuse a double order, because a page can be opened twice.

## The whole solution

[[code-tabs]]
