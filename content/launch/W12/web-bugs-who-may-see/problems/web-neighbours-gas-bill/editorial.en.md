## What I saw first

I did what Farida did. I signed in as `40218` and opened `/?bill=7013`. The neighbour's bill came up, whole.

Then I looked at the page's requests in the Network tab. There were three, and one of them was the odd one:

- `GET /api/me` said Farida. So the sign-in is right.
- `GET /api/bills` held only bills 7096, 7031 and 6948. So the list is right too.
- `GET /api/bills/7013` answered `200`, with Mahesh Tiwari's name in it.

The page only shows what it is given. The fault is behind the third address.

## Where it was

In `bills.js` the list asks whose bill it is, and the single bill does not:

```js
const bill = findBill(req.params.id);
if (!bill) return res.status(404).json({ error: "No such bill" });
res.json(bill);
```

`signedIn` stands before all these routes, and that makes them look safe. But it answers only one question: *who is asking?* Nobody asks the second one: *may this person see this bill?* The number in an address is written by the visitor. It says what they want, not what is theirs.

Now the useful question: **who else uses `findBill` this way?** The receipt, a few lines lower. It has the same hole, and prints the name and address as well.

## The repair

One function answers both questions, and every route that takes a bill's number goes through it:

```js
function billFor(person, id) {
  const bill = findBill(id);
  return bill && maySee(person, bill) ? bill : undefined;
}
```

A stranger's bill is now `undefined`, just like one that does not exist, so both give the same `404` with the same words. In the receipt this comes before the `409`: else "not paid yet" would tell a stranger that the bill is there and that the neighbour owes money.

## Why the quick repairs are not enough

- **Only the bill.** The report speaks of the bill, so the receipt stays open.
- **`403`, "not your bill".** It hides what is in the bill, but tells which numbers exist. The rules ask for `404`.
- **Comparing the consumer number and nothing else.** The office is locked out of every bill but its own, and it has none.
- **Comparing the names.** It works until two Sunita Patels buy gas.
- **Hiding it in `app.js`.** The API still gives the bill to anyone who opens its address directly.

## How to see it sooner

For each route with an `:id`, try it signed in as **two** people. With one test login this fault cannot be seen at all. And when you read the code, look for every lookup by id where the person is not in the same line, or in a function that the line calls.

## The whole solution

[[code-tabs]]
