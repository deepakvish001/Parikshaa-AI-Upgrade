## The idea

Begin with the collection that decides **which lines there are**. Every member needs a line, so begin with `members`. Then fetch two lists, pours and payments, and **add up each list by itself**.

## Step by step

**1. Two lookups, one after the other.**

```js
{ $lookup: { from: "pours", localField: "_id", foreignField: "member", as: "pours" } },
{ $lookup: { from: "payments", localField: "_id", foreignField: "member", as: "payments" } },
```

Savita Patil's document now holds two lists: `pours` with 28600 and 22000, `payments` with 20000 and 5000.

**2. Add up inside the document.**

```js
earned: { $sum: "$pours.paise" },
paid: { $sum: "$payments.paise" },
```

`$pours.paise` is the list of all the amounts. In a `$project`, `$sum` adds up such a list. For an empty list it gives 0, which is just what is asked for.

**3. The balance.** `$subtract` in a stage of its own, because `earned` and `paid` exist only after the `$project`.

## The trap: two lists unwound together

It is tempting to `$unwind` both lists and then `$group`. Look at what the first `$unwind` gives for Savita Patil: 2 documents, one for each pour. Each still has both payments, so the second one gives 2 × 2 = 4. Every pour now stands there twice, and so does every payment:

| | right | after both `$unwind` |
|---|---|---|
| `earned` | 50600 | 101200 |
| `paid` | 25000 | 50000 |

With one pour and one payment, 1 × 1 = 1 and everything is right. That is why this fault gets through a small test and shows up at the end of the month.

Picking out the doubles with `$addToSet` does not save it: two real pours worth the same become one.

## If the lists are long

A lookup may add up on the spot: give it `pipeline: [{ $group: { _id: null, paise: { $sum: "$paise" } } }]`. Then one number travels in place of a thousand documents. An index on `member` in both collections helps either way.

## Common mistakes

- **Beginning with `pours`**: members without a pour are not there, not even those who owe money.
- **`$first` of an empty result**: the field is missing and the balance is `null`. Use `$ifNull` or `$sum`.

## The whole solution

[[code-tabs]]
