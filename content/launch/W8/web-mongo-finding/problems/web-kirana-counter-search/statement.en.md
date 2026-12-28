Imran types two or three letters at the counter of Sharma Kirana Store, and the screen should already show what he may mean.

**Write `suggest(products, typed)` in `suggest.js`.** `server.js` is ready and calls it for `GET /suggest?q=tata`. `typed` is always a text. Return an object with two lists:

| Field | Holds |
|---|---|
| `names` | the names of the found items, A to Z, the first 5 at most |
| `brands` | the brands of **all** found items, not only of those 5; each brand once, A to Z |

- An item is found when its `name` **begins** with the typed text. In any case: `tata`, `TATA` and `Tata` find the same items.
- Spaces before and after the typed text do not count.
- Every other letter and sign means just itself. `3.5` finds `3.5 mm earphone` but not `365 Soap`, and `(` finds names that begin with a bracket.
- Loose items have no `brand`, or `brand` is `null`. They come in `names`, but `brands` never holds `null`.
- When nothing is typed, or only spaces, or nothing is found, both lists are `[]`.

Example: the shop has `Good Day (cashew) 75 g` and `Good Day (butter) 75 g` of Britannia, and `Good jaggery 1 kg` without a brand. `GET /suggest?q=good` answers

```json
{
  "names": ["Good Day (butter) 75 g", "Good Day (cashew) 75 g", "Good jaggery 1 kg"],
  "brands": ["Britannia"]
}
```
