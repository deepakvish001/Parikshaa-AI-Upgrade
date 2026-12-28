Imran has put the wholesaler's new `cost` on the cards; now the prices of a whole shelf must follow. A card in `products`, all money in paise:

```json
{ "_id": "0417", "name": "Toor dal 1 kg", "category": "dal", "cost": 15000, "margin": 10, "mrp": 18500, "price": 15800 }
```

**Write `setRates(products, category)` in `rates.js`.** `server.js` calls it for `POST /rates` with `{"category": "dal"}`.

For every item of this category that has a `cost`:

- The new `price` is `cost` plus `margin` percent of it, **rounded up** to a whole paisa, but never more than `mrp`.
- `oldPrice` keeps the price that the item had just before. An `oldPrice` from an earlier time is written over.
- If the new price is the same as the price now, **nothing** on the card changes, and no `oldPrice` is written either.

Loose items without a `cost`, and all other categories, stay as they are. Every item with a `cost` has a `margin`, an `mrp` and a `price` too.

Give back `{ seen, changed }`: `seen` is how many items of the category have a `cost`, `changed` how many of them got another price. For a category that nobody has, both are 0.

Example: for the toor dal, 10 percent of 15000 is 1500. After the request its card has `"price": 16500` and `"oldPrice": 15800`, and all other fields as before.
