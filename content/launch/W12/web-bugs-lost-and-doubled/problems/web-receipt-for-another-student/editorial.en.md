## What we saw

A right status, `201`, an empty log, and a receipt that belongs to someone else. It never happens to one person alone. That sentence of the report is the best clue. A fault that needs two people at once is about something the two have in common.

## What to ask next

First make it happen when we want it. Two requests, sent together:

```js
await Promise.all([pay(12, 2000), pay(27, 1500)]);
```

The two answers, and then the copy of 241:

```
{"no":241,"roll":27,"name":"Bilal Ahmed","amount":1500,"balance":5000}
{"no":242,"roll":27,"name":"Bilal Ahmed","amount":1500,"balance":5000}

{"no":241,"roll":27,"name":"Bilal Ahmed","amount":1500,"balance":7000}
```

Two answers with Bilal's name, but the list of dues is right. So the money went the right way and only the receipt is mixed. The copy even has Bilal's amount with Asha's balance. That is not one wrong row, it is two receipts in one.

Now `services/receipts.js`. At the top of the file, outside every function, stands `const receipt`. A file is loaded once, so there is one such object for the whole server. `payFee` writes the roll, the name and the amount into it and then waits for the ledger. Node does not stand still at an `await`. It serves the next request, and this is what happens:

| Asha's request | Bilal's request |
|---|---|
| writes roll 12, Asha, 2000 | |
| waits for the ledger | writes roll 27, Bilal, 1500 |
| writes her number, sends the object | waits for the ledger |

What she sends is the object as Bilal left it. That it says `const` helps nothing: `const` keeps the name, not the content. `copyOf` uses the same object, so old receipts mix too.

## The repair

What belongs to one request lives inside the function. Every call then has its own:

```js
const balance = await lowerDue(roll, amount);
const no = await addReceipt({ roll, amount, balance });
return { no, roll, name: student.name, amount, balance };
```

The same in `copyOf`: `return { ...saved, name: student.name }`. The object at the top goes away.

## Repairs that only look right

- **Only the name in a variable of its own.** The name is right now, with another student's amount below it. That is worse, since nobody looks twice.
- **`return { ...receipt }`.** A copy, but made after the waiting. It copies what the other request has written.
- **A queue for payments.** Payments are right, and all counters wait for each other. Copies of old receipts still mix.
- **One object for each roll number.** Then father and mother pay for one child at two counters, and it mixes again.

## How to see it sooner

Read the top of each file. A `let`, or an object that functions write into, is shared by everyone who uses the server. For settings that is fine, for a person's data never. And test each address that writes once with two requests in one `Promise.all`.

[[code-tabs]]
