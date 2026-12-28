Sharma Kirana Store writes every item on a paper card. When the shop closes, a program forgets everything it knew; a **database** does not. MongoDB keeps **documents**, which look just like JavaScript objects, and similar documents lie together in a **collection**.

**Finish `add.js`**, so that this command puts one card into the collection `products`:

```
node add.js "Toor dal 1 kg" 168 24
```

The words after `add.js` are the name, the price in rupees and how many packets there are. The document must hold exactly these fields:

| Field | Type | Here |
|---|---|---|
| `name` | text | `"Toor dal 1 kg"` |
| `price` | number | `168` |
| `stock` | number | `24` |
| `onShelf` | `true` or `false` | `true`, because `stock` is more than 0 |

Then it prints `Added Toor dal 1 kg`.

- Do not give the document a number of your own. MongoDB adds one more field, `_id`, and makes a new value for it each time.
- Running the command twice adds two cards.
- `products` need not exist before. The first document makes it.

The file already opens the database and closes it at the end. You write only the part between.
