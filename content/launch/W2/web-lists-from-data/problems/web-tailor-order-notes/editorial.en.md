## The idea

So far a list could be thrown away and made again, because everything on it came from the data. Here a card holds something the data does not know. So make each card **once**, keep it, and only put the kept cards in a new order.

## Step by step

**1. One card for each order number.** A `Map` finds the card again later:

```js
const cards = new Map(ORDERS.map((order) => [order.no, cardOf(order)]));
```

The key must be different for every order. The number is, the customer is not.

**2. Choose the orders.** `filter` gives a new array, so sorting it does not touch `ORDERS`. Dates like `2026-11-07` sort correctly as text. `7 Nov` and `2 Dec` do not.

**3. Put the cards in place.**

```js
orders.replaceChildren(...chosenOrders().map((order) => cards.get(order.no)));
```

No card is made here. An element that is already on the page is moved. One that is left out goes from the page but stays in the `Map`, with its text and its tick.

There is another good way: save every key and tick under the order number, and write them back into new cards.

## Common mistakes

- **New cards at each change.** Every note and tick is gone after the first sort.
- **Notes kept by position.** By customer, the note of the second card stays second. Arjun's `Chest 38` now belongs to Bhavna.
- **The customer as the key.** Both cards of Meera Joshi get the note that was typed last.
- **Only the cards on the page are kept.** `Only urgent` takes order 41 away, and it comes back empty.

## The whole solution

[[code-tabs]]
