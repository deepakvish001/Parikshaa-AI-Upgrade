## What I saw first

"Good after a restart" means that something is used up while the program runs, and that a restart gives it back. "Longer on a quiet Sunday" means that it goes by requests, not by hours. So I started it and kept `/ops/clients` open beside the page.

A good lookup: `{"open": 0, "opened": 3}`. The list, a booking, a delivery: `open` goes back to 0 each time. Then I typed a number that nobody has, as the people with the old book did. `404`, quite right. But now `open` was 1, and it stayed 1.

## What I asked next

Which other answers leave one behind? An unknown number, booking twice, delivering what nobody booked, a count of -3. All the refusals, and only they. After five, the next request is told `the plan allows 5 clients at once`, whatever it asks for.

## Where it was

Each route opens a client of its own and closes it on its last line:

```js
const { client, db } = await connect();
const consumer = await db.collection("consumers").findOne({ _id: req.params.no });
if (!consumer) return res.status(404).json({ error: "No such consumer" });

await client.close();
```

The `return` leaves before that line. In `routes/godown.js` there is not even a `return` to see: `counted` throws, and the throw leaves too.

## The repair

A `MongoClient` is not one connection for one question. It keeps a pool of them and is made to serve all requests of a program. So there is one, opened when the program starts:

```js
const client = await openClient();

export const db = client.db();
```

The routes import `db`, and there is nothing left to close or to forget.

## Why the smaller repairs are not enough

- **`finally { await client.close() }`** mends the leak, and the shop has a good day until twenty people ask at once: twenty clients, and the plan has five. It also pays for a new connection at every click.
- **One client, but a route still closes it.** After the first lookup it is gone for everybody.
- **`if (!client) client = await openClient()`.** The first twenty requests all come before the first `await` is over, and all of them find `client` empty. Keep the promise, not its result: `client ??= openClient()`.
- **Mending bookings and lookups only.** Three wrong counts in the evening and two the next morning, and we are here again.

## How to see it sooner

For everything that is opened, ask who closes it when the answer is *no*. And watch one number, open clients, while you send refusals: on a sound app it comes back to where it was.

## The whole solution

[[code-tabs]]
