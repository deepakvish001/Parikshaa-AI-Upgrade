## The idea

The body of a request belongs to the caller. The fields of the document belong to you. So never carry the whole body into the database: write down which fields may change, and pick exactly those out of it. This is called an **allow list**. Tomorrow's new field is safe by itself, because nobody has put it on the list.

[[code-tabs]]

`$set` with the picked fields changes only these. What was not sent is not named, so it stays. `$set` with an empty object is of no use to anybody, and that is why "nothing to change" is answered with `400` before the database is asked.

## Gone, but kept

A soft delete writes a date in place of removing the document. It is one short update, but it has a price: from now on **every** query must leave these students out. Put the condition into one small function, here `here(id)`, and use it everywhere. The one place that forgets it is where the student comes back.

The condition stands inside the filter of the update, so finding and writing are one step. A second `DELETE` matches nothing. It gives `404`, and the first date stays.

If the same phone number is sent again, nothing is modified, but the student is there. So the question is "was one found?", never "was one modified?".

## Common mistakes

- **`{ $set: req.body }`.** `feesPaid`, `role` and even `leftOn` can be set by anyone. If the body holds another `_id`, the database refuses, and the answer is a `500`.
- **Replacing the document.** The name, the class and all the rest are lost.
- **`deleteOne`.** The answers look right, but the office has lost the card.
- **Hiding only in the lists.** `PATCH` with the plain id still changes a student who left last year.
