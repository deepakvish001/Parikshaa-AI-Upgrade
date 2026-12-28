A new customer picks what she wants: Jain food, at most 3000 rupees a month, brought to Hadapsar. The page puts her choices into the address. The server looks at `veg` only, and gets even that wrong: `veg=false` shows the vegetarian plans.

**In `server.js`, change `GET /plans`** so that it knows four filters. The plans are in `plans.js`, which you cannot change.

| Filter | A good value | Keeps the plans |
|---|---|---|
| `veg` | `true` or `false` | whose `veg` is the same |
| `jain` | `true` or `false` | whose `jain` is the same |
| `maxPrice` | digits 0 to 9 alone | whose `price` is that or less |
| `area` | any text but an empty one | with exactly that name in `areas` |

- The answer is `200` with the whole plans that pass **every** filter given, in the order of `plans.js`. No plan left gives `[]`.
- A filter that is not in the address keeps all plans. `maxPrice=0` is in the address, so it counts.
- Any other value is a `400` with `{"error": "Check the filters"}`: `veg=yes`, `maxPrice=2.5`, an empty `jain=`, or the same filter given twice. One bad filter is enough, even when the others already leave no plan.
- Other names in the address, such as `page`, are ignored.

**Example.** `GET /plans?jain=true&maxPrice=3000&area=Camp` answers:

```json
[{"id": 2, "name": "Jain thali", "price": 2900, "veg": true, "jain": true, "areas": ["Camp", "Hadapsar"]}]
```
