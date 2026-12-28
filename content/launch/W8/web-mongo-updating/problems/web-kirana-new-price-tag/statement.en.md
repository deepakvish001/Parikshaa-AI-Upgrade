Sharma aunty sticks new price tags on the packets, and the cards in `products` must follow. The `_id` of a card is the code on the packet, as text. `server.js` is ready and calls your functions.

**Write the two functions in `prices.js`.** New here: a collection's `updateOne(filter, change)` changes the one card that the filter finds, and gives back a report of what it did.

| Request | Your function |
|---|---|
| `PATCH /products/0417` `{"price": 172}` | `changePrice(products, id, price)` |
| `PUT /products/0417/offer` `{"offer": "2 for ₹330"}` | `setOffer(products, id, offer)` |

- `changePrice` puts the new `price` on the card. `setOffer` writes the field `offer`, which most cards do not have yet.
- All other fields and all other cards stay as they were.

Both functions give back:

| When | Give back | The caller gets |
|---|---|---|
| The card was changed | `{ changed: true }` | 200 `{"changed": true}` |
| It already held this value | `{ changed: false }` | 200 `{"changed": false}` |
| No card has this code | `null` | 404 `{"error": "No such item"}` |

An unknown code must not make a new card.

Example: toor dal, `0417`, costs ₹168. `PATCH /products/0417` with `{"price": 172}` answers `{"changed": true}`. The same request once more answers `{"changed": false}`.
