## What we saw

Two evenings, two double payments. On Friday two requests with one key ran at the same time. We send them in one `Promise.all`:

```
POST /api/payments  201
{"id":"6b328e581c760533c8ea4c50","booking":104,"rupees":25000,"receipt":"AB-7C0C4CBD"}
POST /api/payments  201
{"id":"6b328e581c760533c8ea4c52","booking":104,"rupees":25000,"receipt":"AB-806AFCE0"}
```

One key, two receipts. For Sunday we send one request, restart the server and send it again: two receipts too. On a quiet day the second request gets the first answer. So the server does know the key, only not always.

## What to ask next

No error, no red line in the log. The question is: what does the server know when the second request comes? In `routes/payments.js` it reads `answers.get(key)`, asks the bank, saves, and only then calls `answers.set(key, payment)`.

- **Friday:** the bank takes 30 ms. The second request looks into `answers` while the first is still at the bank. Nothing is there yet, so it goes to the bank as well.
- **Sunday:** `answers` is a `Map` in memory. The restart empties it.

Two reasons, one wish: the key must be known **before** the money moves, in a place that **stays**.

## The repair

The database keeps the keys. The key itself is the `_id`, and an `_id` can be there only once:

```js
const before = await db.collection("keys").findOneAndUpdate(
  { _id: key },
  { $setOnInsert: { booking, rupees } },
  { upsert: true },
);
```

Looking and writing are one step. `null` means: the key was new, and now it is ours. Then three cases are left:

- **We are first.** Ask the bank, save the payment, write the answer beside the key.
- **Somebody was before us.** Other booking or amount: `422`. Else we look again every 20 ms until the answer is there, and send the same.
- **The bank refused.** Take the key away again, so that the family can try later.

## Repairs that only look right

- **A unique key on the payment, saved after the bank.** The ledger is clean, one receipt. But the collection `charges` has two lines: the second request noticed it only after the money was gone.
- **Keeping the promise in the `Map`.** The second request waits for the first one. Friday is repaired, Sunday is not.
- **Forgetting the refusal.** The key stays, the answer never comes, and the family cannot pay with that key any more.
- **Same booking and same amount is the same payment.** Uncle and aunt give ₹15,000 each, and only one of them has paid.

And disabling the button? It is kind to the user, but the page also tries again by itself.

## How to see it sooner

For every request that moves money, write two tests on the first day: the same request twice in one `Promise.all`, and the same request after a restart. Count at the bank, not in your own list. One gap stays open here: if the server dies between the bank and the saving, nobody knows what happened. Real payment services take the same key themselves. Pass it on, and ask them.

[[code-tabs]]
