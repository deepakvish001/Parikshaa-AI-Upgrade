Sharma aunty wants to see on paper what the shop has. The cards lie in the collection `products`, each with `name`, `price` in rupees, `stock` and `onShelf`.

**Finish `shelf.js`**, so that `node shelf.js` prints one line for each product and then one line with two counts:

```
Toor dal 1 kg: ₹168
Haldi 100 g: ₹38
Kala namak 200 g: ₹22
3 items, 2 on the shelf
```

- The lines of the products may come in any order. The line with the counts comes last.
- Print the price just as it is kept: `62.5` becomes `₹62.5`.
- The first count is of all products. The second is of those whose `onShelf` is `true`. Aunty ticks that field herself: ten packets may be lying in the back room and none on the shelf.
- An empty shop prints only `0 items, 0 on the shelf`. The words stay the same for 1 too: `1 items`.

What is new: `find()` does not give you the documents. It gives a **cursor**, a kind of bookmark from which the documents are still to be fetched. `await cursor.toArray()` fetches them all as a normal list. And `await products.countDocuments()` lets the database count. Give it an object such as `{ name: "Haldi 100 g" }`, and it counts only the documents with that value.

The file already opens and closes the database.
