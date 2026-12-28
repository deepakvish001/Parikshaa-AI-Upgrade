## The idea

There are two questions here, and each has its own answer.

**When are two addresses the same?** A unique index compares texts letter by letter, so `Wilson@` and `wilson@` are two values. Save a second field, here `emailKey`, without the outer spaces and in small letters. The database compares `emailKey`; the page shows `email`.

**For whom does the rule hold?** Only for active logins that have an email. A **partial index** holds only the documents that fit its `partialFilterExpression`. All others are not in it, so they cannot clash with anybody.

[[code-tabs]]

## Why the missing emails matter

In a plain unique index a document without the field counts as if it had `null`, and `null` too may stand there only once. The second parent without an email would be refused. With `emailKey: { $exists: true }` in the condition these documents stay outside.

## The second way in

A document can come into the index later, by a change. When a closed login is opened, `active` becomes `true`, the document now fits the condition, and the database compares it with the others. If the address is in use, `updateOne` throws error 11000 and the login stays closed. So `open` needs the same care as `add`.

## Common mistakes

- **Unique on `email` as it was typed.** One capital letter makes a second login.
- **Saving only the small letters.** The rule is right, but the parent no longer sees what was typed.
- **Unique without a condition.** Closed logins block their address for ever.
- **`open` without `catch`.** The rule holds, but the answer is a `500`.

The real MongoDB offers another way for the letters: an index with a collation of strength 2 takes capital and small letters as equal. The spaces would still be your work.
