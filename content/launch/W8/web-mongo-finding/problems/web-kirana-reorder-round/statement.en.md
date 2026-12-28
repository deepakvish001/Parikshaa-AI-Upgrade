On Monday Imran goes to the wholesale market with some money and a list of what is running out at Sharma Kirana Store. Each item in `products` says for itself when it is time to buy:

```json
{ "name": "Maggi 70 g", "stock": 3, "reorderAt": 12, "packPaise": 33600 }
```

**Finish `reorder.js`**, so that `node reorder.js 2000` prints what he buys for 2000 rupees. `packPaise` is the price of one new pack, in paise.

- An item is on the list when its `stock` is **at or below its own** `reorderAt`.
- An item without `stock` has not been counted yet, and one without `reorderAt` is never bought again. Neither is on the list.
- The emptiest shelf comes first: lowest `stock` first, and for the same `stock` by `name`, A to Z.
- He buys one pack of each while the money lasts. At the **first** pack that costs more than what is left he stops and goes home, even if a later one would fit. A pack that takes exactly the last rupee is bought.
- Print a line for each pack, and at the end what is left. The ready `money` writes the amounts.

The real shop has 40,000 cards, so walk through the cursor one document at a time, with `for await`. `toArray` must not be in your file.

Example:

```
Maggi 70 g: ₹336.00
Toor dal 1 kg: ₹1450.00
Left: ₹214.00
```
