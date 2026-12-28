## The idea

A page is slow when it asks too often, for too much, or for things it then throws away. The given board does all three:

| What it did | Trips | What it needed |
|---|---|---|
| one `findOne` for each name | 24 | two lists of names |
| all waiting jobs, to take `.length` | 1 | one number |
| whole jobs, photos and all | 1 | four fields |

Twelve rows, 26 trips. On your own laptop nobody notices. With the database two milliseconds away in another building, and a hundred rows, everybody does. This is known as the **N + 1 problem**: one query for the list, then one for each of its N rows.

## Step by step

**1. The jobs, only what is shown.** A projection names the fields. The database still reads the whole job, but the photos stay there.

**2. All names in one question.** `{ _id: { $in: ids } }` gives every customer of the page. Two things about the answer: a customer with two jobs comes **once**, and the order is **not** that of `ids`. So put them into a `Map` by `_id` and look each one up.

**3. Let the database count.** `countDocuments` sends back a number, not 36 jobs.

**4. Together where possible.** The two lists of names and the count do not need each other, so `Promise.all` sends them at once. That saves waiting, not trips.

**5. Nothing found is an answer too.** `map.get(id) ?? null` covers the job without a technician and the customer who is gone.

## $in or $lookup?

`$lookup` does the same in one trip, and is right as well. Then mind two things: `$unwind` drops a row whose partner is missing, unless you say `preserveNullAndEmptyArrays: true`; and the joined documents come whole unless you project them. With `$in`, the list should stay short, as here with the rows of one page.

## Common mistakes

- **`Promise.all` around the same `findOne`s.** It looks fast, yet the database gets just as many commands.
- **`names[i]`** for the job at place `i`.
- **`toArray()` and then `.length`.**

## The whole solution

[[code-tabs]]
