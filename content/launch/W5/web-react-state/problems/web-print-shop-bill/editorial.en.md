## The idea

Four things can be chosen by a person: pages, copies, colour, binding. Those are the state. The sheets, the price and the sentence follow from them, so they are not state. They are worked out again each time the component runs, and a component runs again after every change of state.

## Step by step

**1. Keep what the person chose, as they typed it.**

```jsx
const start = { pages: "", copies: "1", colour: false, binding: false };
const [order, setOrder] = useState(start);
```

The numbers stay text here. An empty field is `""`, and that is a real state of a form.

**2. Let the state fill the fields.** `value` shows the state, `onChange` changes it:

```jsx
<input value={order.pages} onChange={(event) => setOrder({ ...order, pages: event.target.value })} />
```

`...order` copies the other three choices. A checkbox has `checked` in place of `value`.

**3. Work out the rest in plain lines.**

```jsx
const sheets = pages * copies;
const binding = order.binding && sheets < 50 ? 30 : 0;
const total = sheets * (order.colour ? 10 : 2) + binding;
```

There is no effect and no second state. These lines cannot be out of date, because nobody has to remember to run them.

**4. Start again.** `setOrder(start)` is the whole of New order. The fields follow, as their value comes from the state.

## Common mistakes

- **The price in a state of its own.** Then every handler has to set it, and one day one of them forgets. In our wrong answer it is New order: the form is empty and the old price still stands there.
- **Reading the state right after setting it.** In the same handler it still has the old value, so the price is one key behind.
- **`Number("")` is 0.** Without a check, an empty field gives `0 sheets, ₹0`.

## The whole solution

[[code-tabs]]
