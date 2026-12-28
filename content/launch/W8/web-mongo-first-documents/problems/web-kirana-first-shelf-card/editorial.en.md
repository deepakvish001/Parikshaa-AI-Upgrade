## The idea

A program's variables live only as long as the program. A database is another program that goes on running and keeps what it is given. Your code reaches it in three steps, from large to small:

- the **client** is the line to the database server, `new MongoClient(address)`;
- a **database** is one shop's drawer, `client.db()`;
- a **collection** is one box in the drawer, `.collection("products")`.

Into the box go documents. A document is written like a JavaScript object, and each field keeps its type: text stays text, a number stays a number.

## Step by step

**1. Mind the types.** Every word after `node add.js` arrives as text, so `price` is `"168"`. MongoDB does not turn it into a number for you. Do it yourself with `Number(price)`.

**2. A true or false.** `Number(stock) > 0` already is `true` or `false`. No `if` is needed.

**3. Insert and wait.** The database is another program, so its answer takes a moment. `await` waits until the card is really kept:

```js
await products.insertOne({ name, price: Number(price), stock: Number(stock), onShelf: Number(stock) > 0 });
```

**4. The `_id`.** You gave none, so each document got a new one, an `ObjectId`. That is why two cards with the same name can lie side by side.

## Common mistakes

- **Saving the price as text.** It looks right when it is printed, but later "all items under 100 rupees" will not find it.
- **Putting the object inside another one**, `insertOne({ product })`. The document then has one field, `product`, and no `name`.
- **Giving `_id: 1`.** The first card goes in. The second is refused, because an `_id` may be used only once.
- **Forgetting `await`.** The program then closes the line while the card is still on its way.

## The whole solution

[[code-tabs]]
