## The idea

The starter has two effects, and the right page has none. An effect is for keeping something outside React in step with what the page shows. Neither job here is like that. The total follows from the state, so it is worked out. The message has a reason, and that reason is a press of a button, so the press sends it.

## Step by step

**1. Work the total out while drawing.**

```jsx
const total = boxes * sweet.price;
```

State and effect for it can both go. With the effect, React drew the page once with the old total and then a second time with the new one.

**2. Send in the handler.**

```jsx
function order() {
  sendSms(mobile, `Order: ${count} of ${sweet.name}, ₹${total}`);
}
```

The handler was made in the draw that the person saw. So the message says what stood on the page at the press.

**3. Take the flag away.** `ordered` was there only to tell the effect about the press. Nobody needs it now.

A question that helps: why does this code run? "Because the page now shows this" is an effect. "Because somebody pressed that" is a handler.

## Common mistakes

- **All values in the effect's list, as in the starter.** After the order, each new box and each key in Mobile sends a message.
- **Only `[ordered]` in the list.** The changes are quiet now. But the flag is up after the first order and stays up, so the second press changes nothing and sends nothing.
- **Keeping the last text in state and sending when it changes.** Two different orders work. The same order twice gives the same text, no change and no second message.
- **Setting the total in the handlers of the boxes.** Then another sweet has a new price, and the total still has the old one.

## The whole solution

[[code-tabs]]
