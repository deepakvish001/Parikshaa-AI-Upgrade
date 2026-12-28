## The idea

A page is a cut out of a list, and a cut needs two numbers: **how many books to skip, and how many to take**. The caller sends neither directly. He sends a page number, and the server works out the skip from it. The rest of the answer tells him where he stands, so that his screen can show "page 3 of 3" without asking again.

## Step by step

**1. Read, with defaults.** What comes in the address is always text. `Number(req.query.page ?? 1)` takes `1` when nothing was sent and makes a number of the text otherwise, so the answer says `3` and not `"3"`.

**2. Hold the top.** `Math.min(asked, 20)` leaves 7 as 7 and turns 50 into 20. Without a top, one caller with `limit=1000000` makes the server read and send everything. Do this **before** any other sum: skip, cut and `pages` must all use the same limit, or pages overlap or leave holes.

**3. Cut.** Page 1 skips nothing, page 2 skips one full page:

```js
const start = (page - 1) * limit;
books.slice(start, start + limit);
```

`slice` is kind at the end of the list. Past the last book it gives a shorter list or an empty one, never an error, so the page after the last needs no `if`.

**4. Count the pages.** 12 books by 5 is 2.4, and the 0.4 needs a page too: round **up** with `Math.ceil`. For 0 books it gives 0.

## Common mistakes

- **`Math.floor(total / limit) + 1`.** Right for 12 books by 5, but 12 books by 4 become 4 pages, and the last one is empty.
- **404 for an empty page.** The address is right, there is just nothing on it now. An app that loads until the list is empty would show an error to a happy buyer.
- **`total: items.length`.** That is the size of this page. `total` is for the whole stall.

At work the list lies in a database, and the same two numbers go into the query as "skip" and "limit"; the count is a second query.

## The whole solution

[[code-tabs]]
