## The idea

One document changes whole or not at all. Here three documents belong together: two accounts and an entry. For that MongoDB has the **transaction**: all its writes count together, or none does.

## Step by step

**1. Open a session and let the driver lead.** `client.withSession` gives a session and closes it at the end. `session.withTransaction(work)` begins the transaction, runs your function and commits:

```js
await client.withSession((session) =>
  session.withTransaction(async () => {
    // all reads and writes of the transfer
  }),
);
```

**2. Give `{ session }` to every call.** The session is what makes a call part of the transaction. A call without it goes to the database by itself: it counts at once, and nobody takes it back.

**3. Look inside, too.** The reads of the two accounts stand in the transaction, first the `404`, then the `409`. All of them see one picture of the database.

**4. Refuse with an error.** When your function throws, `withTransaction` takes everything back and passes the error on. So `throw new Refused(…)` is enough, wherever it stands.

## Two at the same moment

Two transactions want to change account 14. The second does not wait: MongoDB ends it with a *write conflict*. The driver knows this kind of error and **runs your function again from the start**, now with the new balance. That is why the check must be inside: a second run has to look again.

On your own machine, transactions need a replica set; a single plain `mongod` refuses them.

## Common mistakes

- **No transaction, debit first.** If the other account does not exist, the credit is gone. Putting it back by hand helps only until the program stops in between.
- **One call without the session.** The entry looks right in every quiet test. When the function runs a second time, there are two of them.
- **The balance is read before the transaction.** Five transfers all see enough, and the account falls below 0.
- **`return` in place of `throw`.** A function that ends quietly counts as done, and its writes are committed.

## The whole solution

[[code-tabs]]
