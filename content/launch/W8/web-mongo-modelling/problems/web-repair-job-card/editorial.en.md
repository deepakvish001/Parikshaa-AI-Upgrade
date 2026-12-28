## The idea

Before you ask "what are the things?", ask **"what is read together?"** At the counter the answer is short: the whole card, every time. Nobody asks for a fault alone. So the card is one document, with the customer as an object in it and the faults as a list.

In a database of tables a list needs a table of its own, and a join puts the pieces together again. A document can simply hold the list. `$lookup` can join here too, but a join is work done at every read to undo a cut that nobody needed.

## Step by step

**1. Write it as it is read.** The card in the request already has the right shape, so `insertOne` takes it. The driver puts an `_id` into the object you give it; `{ ...card }` gives it a copy, and the answer stays clean.

**2. Ask inside.** `{ "customer.phone": phone }` looks into the object. The dot needs the quotes.

**3. Let the database add.** Two people read the list, both add one fault, both write it back: the second list has no idea of the first fault. With one command there is no gap between reading and writing:

```js
cards.findOneAndUpdate({ no }, { $push: { faults: text } }, { returnDocument: "after" });
```

It also returns the changed card, so no second trip is needed.

## When is a list inside right?

| How many? | Example | Where |
|---|---|---|
| few | the faults of a card | inside the document |
| many, up to some hundreds | the jobs of a customer | a document each, with the customer's number in it |
| very many, no end | the readings of a meter | a document each, or one for each hour |

A document may be 16 MB at most, but the trouble starts long before: the whole of it is read each time. Ten faults are fine. The customer's name is copied onto every card, and that is right as well: a card says who came **that day**.

## Common mistakes

- **One collection for each noun**, out of habit from tables.
- **Read, change, write back** a whole list.
- **`{ phone }`** for a field that is inside `customer`: no error, only an empty list.

## The whole solution

[[code-tabs]]
