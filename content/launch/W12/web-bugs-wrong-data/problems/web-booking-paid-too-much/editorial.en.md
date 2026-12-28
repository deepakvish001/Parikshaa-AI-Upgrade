## What we saw

Two wrong things on one screen. The status is `200` and the log is empty, so we read the body of `GET /api/ledger`, not the page:

```
{"family":"Tiwari","date":"2026-11-21","paid":40000,"total":null,"no":101,"balance":null}
{"family":"Khan","date":"2026-12-12","paid":240000,"total":209000,"no":104,"balance":-31000}
```

The first line is a surprise. The server does not say 0 for the Tiwaris, it says `null`: "I do not know". The page formats `null` as money, and that gives ₹0. So "not known" became "all paid".

## What to ask next

**Khan.** ₹2,40,000 is exactly 3 times ₹80,000. A whole number like 3 is no accident, so we look for three of something: the Khans have three extras. The total is too large by ₹39,000, which is all the extras once more, and there are two payments. Each list is counted as often as the other is long. We stop the query after the second `$unwind` and look:

```
{"extra":"Stage flowers","extraRs":18000,"paid":50000}
{"extra":"Stage flowers","extraRs":18000,"paid":30000}
{"extra":"Welcome drinks","extraRs":9000,"paid":50000}
{"extra":"Welcome drinks","extraRs":9000,"paid":30000}
{"extra":"Ice cream counter","extraRs":12000,"paid":50000}
{"extra":"Ice cream counter","extraRs":12000,"paid":30000}
```

One wedding, six documents: every extra with every payment. Mishra has one of each, and 1 times 1 is 1. That is why he is right.

**Tiwari.** The document itself has no `discount`. It was written before that field existed. In a pipeline, a number less a missing field is `null`, and `null` travels on into the balance.

## The repair

Nothing has to be taken apart. `$sum` can add up a list inside a document, and the booking stays one document:

```js
extras: { $sum: "$extras.rupees" },
paid: { $sum: "$payments.rupees" },
```

And for a discount that is not there we say what counts:

```js
{ $ifNull: ["$discount", 0] }
```

## Repairs that only look right

- **`$addToSet` in place of `$sum`**, to be rid of the copies. The Khans are right, until somebody pays ₹20,000 twice. Two equal amounts are not one amount.
- **Adding up only the payments before the `$unwind`.** Now `paid` is right, and the total still grows with every payment.
- **`$ifNull` around total and balance.** The `null` is gone and the server itself now says 0. The place to say "none" is the field that is missing, not the result.
- **Starting from the payments.** Short and quick, and the Vermas, who have not paid yet, vanish from the ledger. They are the ones to phone.

## How to see it sooner

Test every total with a booking that has two or more of **both** lists. With one of each, this fault cannot be seen. When a sum is wrong, divide it by the right one: a whole number means rows that were multiplied. And when a field is added to a collection, the old documents do not get it by themselves. Either fill them in on that day, or let every reader say what a missing one means.

[[code-tabs]]
