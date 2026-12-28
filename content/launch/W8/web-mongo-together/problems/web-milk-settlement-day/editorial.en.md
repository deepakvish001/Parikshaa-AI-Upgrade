## The idea

Four writes belong together, so they go into one transaction. That is the easy half. The hard half is a sentence people read past: **`withTransaction` may run your function more than once.** The database takes back what the first run wrote. It cannot take back what the first run did anywhere else: an SMS, or a total kept in memory.

## When does it run again?

All settlements change the same `counters` and `cash` documents. If two are open at once, one gets a *write conflict*, everything it wrote is taken back, and the driver calls your function again. The commit itself can also be turned down, after your last line has run. Then too the driver starts again.

## Step by step

**1. Only database calls inside, each with the session.**

```js
await payments.insertOne(payment, { session });
```

A call without `{ session }` is not part of the transaction. It stays when the rest is taken back.

**2. Start from nothing in every run.** `unpaid`, `paise` and `payment` are made inside the function, so a second run reads the books afresh.

**3. Stop by throwing.** When the cash is too low, throw an error. If you `return`, the function has ended well for the driver, and it commits what was written so far, such as a used-up number.

**4. The number is part of it.** The counter goes up in the same transaction, so a failed settlement gives its number back. The price: settlements must wait for one another. Do this only where a gap is not allowed.

**5. The SMS after the commit.**

```js
payment = await session.withTransaction(() => writePayment(member, session));
sendSms(payment);
```

When the `await` is over, the payment is in the books for good.

## What is still open

If the program dies between the commit and the SMS, the SMS is lost. At work one writes a document "SMS to send" in the same transaction, and another program sends it and ticks it off.

## Common mistakes

- **The SMS as the last line inside.** The commit comes after that line, and may fail.
- **Adding to a variable that lives outside:** the second run adds everything once more.
- **`Promise.all` inside a transaction:** the driver does not support calls side by side in one session.

## The whole solution

[[code-tabs]]
