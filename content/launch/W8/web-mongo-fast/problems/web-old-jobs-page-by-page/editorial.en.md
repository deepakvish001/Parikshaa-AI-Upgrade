## The idea

`skip(1580)` does not jump. The database walks past 1580 entries, throws them away, and only then begins to give. Page 1 reads 20, page 80 reads 1600, and the insurance man pays more at every step.

It is also wrong as soon as the list moves. "Leave out 20" means other jobs once a new one stands on top: the last job of page 1 comes again as the first of page 2.

So do not count. **Keep a bookmark**: where the last page ended. An index is sorted, so the database can go straight to that place and read on from there.

## Step by step

**1. An order without ties.** Forty jobs may share a day. `_id` is different for each, so `{closedOn: -1, _id: -1}` leaves no doubt who comes next.

**2. The bookmark holds the whole order.** Both values of the last job shown go into the cursor.

**3. What comes after it?** Any older day, or the lower numbers of that same day:

```js
{ closedOn: { $lte: day }, $or: [{ closedOn: { $lt: day } }, { _id: { $lt: no } }] }
```

`$lte` says where in the index to begin, the `$or` leaves out what was shown, and `limit` stops the reading. Two queries, first the rest of the day and then the older days, are right as well.

**4. Ask for one more.** With 21 found, there is another page. With 20 or fewer, this is the last.

**5. Doubt what comes back.** A cursor travels through the caller's hands, so check it before use. A date must become a `Date` again: MongoDB never finds a date when you compare with a text, and gives no error.

## When is skip fine?

| | Skip | Bookmark |
|---|---|---|
| "Go to page 37" | yes | no, only next |
| Cost of a deep page | grows | stays |
| List changes meanwhile | repeats and hides | stays right |

For a short list in an office tool, skip is simple and good enough. For feeds, exports and long histories, use a bookmark.

A bookmark makes no photograph of the list. A job entered late **for an old day** still appears if its place is yet to come.

## Common mistakes

- **`$lt` on the day alone** loses the rest of the day; **`$lte`** shows some again, or never moves on.
- **A cursor that hides a number for skip.** It is skip in new clothes.
- **"The page is full, so there is more."**

## The whole solution

[[code-tabs]]
