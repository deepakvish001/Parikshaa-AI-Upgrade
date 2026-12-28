Sharma aunty is arranging her shelves by brand. Packets have a field `brand`. Loose items, such as sugar from the sack, have **no `brand` field at all**.

New today: a filter can ask about a list, or about the field itself.

| Filter | Asks |
|---|---|
| `{ category: { $in: ["dal", "rice"] } }` | is it one of these? |
| `{ category: { $nin: ["dal", "rice"] } }` | is it none of these? |
| `{ category: { $ne: "dal" } }` | is it anything but this? |
| `{ category: { $exists: true } }` | does the document have this field? |

**Write the three functions in `brands.js`.** `server.js` is ready. It turns `names` into a list for you, and calls them:

| Address | Function | Finds |
|---|---|---|
| `GET /brands?names=Tata,Amul` | `ofBrands` | items of any of these brands |
| `GET /except?names=Tata,Amul` | `exceptBrands` | everything else in the shop, **loose items too** |
| `GET /others/Tata` | `otherPackets` | packets of any other brand, **no loose items** |

Each returns a list of whole documents, in any order, or `[]`.

`names` may be empty. Then `ofBrands` gets an empty list and finds nothing, and `exceptBrands` finds the whole shop.

Example: the shop has Tata salt, Amul butter and loose sugar. `/except?names=Tata` gives the butter and the sugar. `/others/Tata` gives

```json
[{ "_id": "0302", "name": "Amul butter 100 g", "brand": "Amul" }]
```
