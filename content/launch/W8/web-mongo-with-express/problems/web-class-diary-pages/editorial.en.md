## The idea

A page can be named in two ways. "Leave out the first 20" counts from the top, and the top moves: when a teacher writes a new entry, every old one slips down by one place, and the last entry of page 1 comes again on page 2. "What is older than this entry" does not move. That is why the app sends back an **id**, not a page number.

[[code-tabs]]

An `ObjectId` begins with the time at which it was made, so the newest entry has the greatest `_id`. (Two servers writing in the same second may get their ids in either order; a diary can live with that.) We sort by it from great to small, and the next page is everything **less than** the last id that we sent. The database has an index on `_id` anyway, so page 50 is as quick as page 1. `skip` would have to walk past all the entries before it.

## Is there more?

Ask for one entry more than the page needs. If it comes, there is a next page; it is not sent, only noticed. This costs almost nothing, and no second query is needed.

## The filter, built by hand

Start with `{}` and put in only what came. Each value is one text, because we refuse a part that came twice: Express makes a list of it, and a list in a filter means something else.

## Common mistakes

- **`next` whenever the page is full.** If exactly 4 entries are left and `limit` is 4, the parent scrolls and gets an empty page.
- **`{ cls, subject }` at once.** A part that was not sent is `undefined`. The driver sends it as `null`, and no entry has the subject `null`: the list is empty.
- **The whole `req.query` as the filter.** Then `from=sms` looks for entries with a field `from`, and the caller decides what is searched.
- **`$gt` in place of `$lt`.** With the newest first, going on means going to smaller ids. And `$lte` sends the last entry again.
