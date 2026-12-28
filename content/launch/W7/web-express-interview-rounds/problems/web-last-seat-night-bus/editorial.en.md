## The idea

The route mixed two kinds of work: talking HTTP, and deciding what may be sold. Once the deciding stands in a file of its own, there is one door to the seats, and the second problem becomes small: let the callers through that door **one after another**. A service that is handed its store can also be tried without a server and with a store made for the test.

## Step by step

**1. The rules move.** Take the trip, the count of seats, the price and the two writes into `book`. What was `return res.status(404)` becomes an error with a word for the reason:

```js
if (!found) throw refusal("NO_TRIP");
```

The service does not know that this will be a `404`. A program that sells tickets at the counter can use the same service and show the same reason in its own way.

**2. The routes get thin.** Each one looks at the body, calls the service and shapes the answer. The phone number is hidden here, since that is about showing. In Express 5 a rejected promise of an `async` route goes to the error function, so the codes are turned into statuses in **one** place.

**3. One change at a time.** Between reading `seatsLeft` and writing it back there are waits, and in each of them another buyer can read the old number. So every change waits for the promise of the change before it:

```js
const mine = last.then(change);
last = mine.catch(() => {});
return mine;
```

The caller gets `mine`, with its error if there is one. The queue keeps the copy with the `catch`. Without that, one refused booking would refuse all who come after.

**4. Cancelling changes the seats too.** It stands in the same queue, with its look at the booking inside. The second cancel then finds nothing, and the seats come back once.

## Common mistakes

- **Moving the code and nothing more.** The files look fine, and the last seat is still sold twice.
- **A queue around `book` alone.** Two cancels at once both answer `204`.
- **A `busy` flag that sends others away.** With 3 free seats, 5 buyers get one seat between them. Waiting is not refusing.
- **Reading straight from the store in the easy routes.** Then there are two doors again, and `server.js` cannot be used with another service.

This queue lives in one process. When two servers sell from one database, people let the database do it: one update that says "take 1 seat if there are seats", or a transaction.

## The whole solution

[[code-tabs]]
