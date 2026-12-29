The search desk of a college library. The catalogue is slow, so a cache stands before it. Nothing in it has to outlive a restart.

The server and the catalogue are written. **You change `{{main}}` and nothing else.**

## What it must do

| Request | Right answer | Wrong answer |
|---|---|---|
| `GET /books/:id` | `200`, `id`, `title`, `shelf` | `404` `no_such_book`, `502` `catalogue_down` |
| `PUT /books/:id` with `title`, `shelf` | `200`, the book as it is now. A new `id` adds a book | `502` `catalogue_down` |

The server makes the status from what your code returns or throws. The checks also use `GET /reads`: `total` is how often the catalogue was read, `most` is the most readings at one time.

## Rules

1. A book that is in the cache is given from there, without a reading.
2. The cache keeps at most `size` books. When one more comes, the book that was not asked for the longest leaves. Every `GET` of a book counts as asking for it, also when the cache answers.
3. A book stays for `ms` milliseconds after it came from the catalogue. When it is exactly `ms` old it is over. Being asked for does not make its time longer.
4. A book that is over takes no place: it leaves before any other has to.
5. When many people ask for one book that is not there, in the same moment, that is one reading, and all of them get its answer. Readings of different books do not wait for each other.
6. Only a book is kept. A failed reading is not, and "no such book" is not: the next `GET` asks the catalogue again.
7. When the answer to a `PUT` has gone out, nobody who asks after it gets the old book, also when an old reading was still under way. A changed book is read again at its next `GET`.
8. What is in the cache is given while the catalogue is down.

## What you are given

| Name | What it is |
|---|---|
| `{{size}}`, `{{ms}}` | How many books, and for how long. They differ from library to library |
| `{{now}}` | The time in milliseconds. This clock stands still until the checks move it with `POST /clock` |
| `{{read}}` | The book as it is when the reading begins, or `{{nothing}}`. Slow. Throws when the catalogue is down |
| `{{write}}` | Changes a book in the catalogue, and gives it back. Throws when the catalogue is down |
