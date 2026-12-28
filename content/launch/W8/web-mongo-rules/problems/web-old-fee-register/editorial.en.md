## The idea

New rules on old data are a matter of **order**. First make the data fit, then switch the rules on. A unique index cannot be made while a number is there twice: `createIndex` fails with error 11000, and the program has no such rule at all.

[[code-tabs]]

## Step by step

1. **Move the doubles.** Sorted by `paidOn`, newest first, the first receipt of each number stays. Every other one is copied to `doubles` and only then deleted. If the power goes between these two steps, the receipt is in both places, but it is never lost.
2. **Turn texts into numbers**, but only those we can read for sure. Nobody can guess what `"by cheque"` was worth.
3. **Make the unique index.**
4. **Set the validator** with `validationLevel: "moderate"`.

## A start that does no harm

`prepare` runs every day. On a tidy register steps 1 and 2 find nothing to do. `createIndex` and `collMod` with the same rules change nothing. The copy is a `replaceOne` with `upsert`, so a copy left by a start that was cut off is simply written again. An `insertOne` would fail there with a taken `_id`, at that start and at every later one.

## What moderate means

With the usual level, `strict`, every update must end in a good document. A receipt with two faults could then never be corrected one fault at a time. With `moderate` the database does not check an update of a document that was broken **before** it. New receipts and good old ones are checked as always. So the day `F-103` becomes good, the rules hold for it too.

## Finding the broken ones

`$jsonSchema` also works in a filter. `$nor` turns it round: all that do **not** fit. The list uses the very same rules as the validator, so the two can never disagree.

## Common mistakes

- **The index first, with a `catch` round it.** The program starts and all looks well, but the rule is missing, and the next double gets in.
- **Deleting the doubles.** A receipt is a proof of payment. Move it, so that somebody can look at it later.
- **Leaving out `validationLevel`.** The office gets `422` for a step in the right direction.
