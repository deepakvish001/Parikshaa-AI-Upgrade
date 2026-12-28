## What I saw first

I opened Mrs Banerjee's bill. Under "Payments taken" stand all three of hers: 4,000, 3,500 and 8,000. A little above it says "Advance ₹3,500". So the money is not lost. The same page tells the same thing twice, and the two do not agree.

In the database they are two places: a list of `payments`, and a number `advance` that is kept in the booking. When one thing is written down twice, ask who writes the second one.

## Where it was

In `money.js` a payment is put on the list, and then:

```js
await bookings.updateOne({ _id: booking }, { $set: { [kind]: amount } });
```

`$set` replaces. After the first payment that looks right, for there was nothing before it. The second pushes the first one out. I tried it on a guest without payments: 2,000, then 1,500, and the bill said 1,500.

```js
await bookings.updateOne({ _id: booking }, { $inc: { [kind]: amount } });
```

The same line writes `final`. So a guest who pays at the door half in cash and half by phone had the same trouble.

## What I asked next

Now new payments are right. But Mrs Banerjee's bill still says 3,500. The fault has stopped, and what it wrote in the past weeks stays. Can we still know the right numbers? Yes: the list of payments was never wrong.

Before writing a clean-up I looked for bookings that look odd and are right. Colonel Rathore has an advance of 3,000 and not one payment. That is `fromBook`, from the paper book. Whoever adds up payments alone takes his money away.

## The repair of the old books

When the server starts, before it listens, each booking gets the full sums:

```js
const advance = fromBook + (paid.get(`${id} advance`) ?? 0);
const final = paid.get(`${id} final`) ?? 0;
await bookings.updateOne({ _id: id }, { $set: { advance, final } });
```

Here `$set` is right, since the whole sum is worked out anew. It does not ask what stood there before, so it can run a hundred times with the same end. Right bookings get the number they had.

## Why the smaller repairs are not enough

- **`$inc` alone**: right from today, and those who paid too much never hear of it.
- **Adding up on the bill only**: the bill is right, the list and the accountant's books are not. `advance` is still wrong for the next person who uses it.
- **Adding what is missing at the start**: right once. The next restart adds it again.
- **Payments without the paper book**: helps Mrs Banerjee and robs the Colonel.

## How to see it sooner

Try everything that may happen twice, twice. And after each bug that *writes*, ask a second question: what has it already written? A repair that you may run again without fear is one that sets the whole truth, not one that adds a difference.

## The whole solution

[[code-tabs]]
