The branch in Nashik keeps waiting parcels on a shelf with 4 numbered places. `shelf.js` keeps the shelf, and it is right. Its tests are not: run `shelf-test.js` and it is red, though nothing is wrong with the shelf. **Rewrite `shelf-test.js`** so that it is green on every right `shelf.js`, and red when one of these rules is broken.

| Call | What it does |
|---|---|
| `putUp(slip)` | Puts the parcel on the **lowest** free place and gives that number, 1 to 4. A slip that is on the shelf already keeps its place: it gives that number again and takes no second place. On a full shelf a new slip gets `null` |
| `whereIs(slip)` | The number of its place, or `null` |
| `giveBack(slip)` | Frees the place and gives its number. A slip that is not on the shelf: `null` |
| `freePlaces()` | How many places are free |
| `clearShelf()` | Frees every place, all 4 of them if the shelf was full |

`PLACES` is 4. A slip is a text such as `"NSK-3001"`.

**What lies on the shelf when a test begins is not promised.** Parcels of yesterday may be there, other ones each morning, and people use the shelf between your tests too.

`node shelf-test.js` ends with exit code 0 when all tests are green. The checks run your file with other copies of `shelf.js`: right ones, one of them written in another way, and copies with one broken rule. Use `node:test` and `node:assert/strict`.

For example, on a shelf with nothing on it, `putUp("NSK-3001")` gives `1` and `putUp("NSK-3002")` gives `2`.
