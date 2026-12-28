## The idea

A page number counts from the top: "skip three, give three". But here the top moves. Look at six books, newest first, in pages of three:

| What happens | The list | Page 2 | The buyer |
|---|---|---|---|
| Page 1 was `F E D` | `F E D C B A` | `C B A` | sees all |
| `G` is added after page 1 | `G F E D C B A` | `D C B` | sees `D` twice |
| `F` is sold after page 1 | `E D C B A` | `B A` | never sees `C` |

So remember not **how many** he saw but **where he stopped**: "after `D`". Whatever happens above `D`, what follows it is the same. Such a remembered place is called a cursor.

## Step by step

**1. An order without ties.** Two books may have the same time, so the `id` settles it. Now every book has exactly one place.

**2. The cursor holds everything the order looks at**: time and `id`. With the time alone you must choose between `<`, which drops the other books of that minute, and `<=`, which sends some again.

**3. Compare, do not search.** Take the books that stand after the place in the cursor:

```js
books.filter((book) => inFeedOrder(place, book) < 0);
```

Nobody needs the book itself any more, so it may be sold. The same function sorts and compares; the two can never disagree.

**4. Is there more?** Look before you cut: if more than `limit` books are left, something follows. Otherwise `next` is `null`.

**5. Make it safe for an address, and check it on the way back.** The time has a `+`, which an address reads as a space. `base64url` uses only safe signs. It is no secret and no lock: anybody can read it or write one. So what comes back is input like any other. Does it have the form we write? If not, `400`.

## Common mistakes

- **The number of books seen, packed as a cursor.** It looks different, and still counts from the top.
- **`findIndex` with the last `id`.** Once that book is sold it gives `-1`, and `-1 + 1` is the beginning: the buyer starts again.
- **Keeping each buyer's list in memory.** It grows with every buyer, and is gone after a restart.

The price: nobody can jump to page 40. For a feed that is fine; for a table with page buttons stay with numbers. In a database a cursor is fast too: with an index on time and id it goes straight to the place, while "skip 100000" walks past all of them.

## The whole solution

[[code-tabs]]
