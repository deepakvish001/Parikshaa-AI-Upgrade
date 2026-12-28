Every morning a van stops at Sharma Kirana Store, and Imran types its list into a file. All of it should go into the collection `products` in one go.

**Finish `unload(items)` in `unload.js`.** It gets the list, puts every item into `products` as it is, and returns how many went in. The ready file `run.js` reads the list and prints your number:

```
node run.js morning.json
```

prints `Added 3`.

Two things are new:

- `insertMany(list)` puts a whole list of documents in with one message. Its result has the number in `insertedCount`.
- This time **you open the client yourself**, with `new MongoClient(process.env.MONGO_URL)`, and you must also close it with `await client.close()`. An open client keeps the program alive, so it would never end. `run.js` waits 1 second and then stops it with a message.

Rules:

- An empty van, `[]`: return `0` and add nothing. MongoDB refuses to insert an empty list.
- An item may bring its own `_id`. If that `_id` is taken, MongoDB refuses the item and `insertMany` throws an error. The items before it stay in. Let the error go on to `run.js`, which prints it and ends with exit code 1. The client must be closed in this case too.
