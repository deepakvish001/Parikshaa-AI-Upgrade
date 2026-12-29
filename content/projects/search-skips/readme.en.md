The search of a second-hand book shop. It gives the books that fit, page by page.

The bugs are in `{{main}}`. **You change `{{main}}` and nothing else.**

## What people say

1. "I searched for Sharma, 3 books on a page, and read every page. The dearest one is on none of them, and it stands on your shelf."
2. "The question papers all cost 60. I saw 2023 on the first page and again on the second, and never saw 2025."
3. "It says that there are 3 pages. The third one is empty." And: "I see 4 books, and above them stands: 1 found."
4. "My phone writes the first letter big and puts a space at the end. Then nothing is found."
5. "I typed `%` to find the book about 100% marks, and got the whole shop."

## What it must do

| Request | Right answer |
|---|---|
| `GET /books?q=physics&page=2&size=3` | `200` with `page`, `pages`, `total`, `books` |
| `POST /books` with `title`, `writer`, `price` | `201`, `id`. The server does this itself |

Without `q` it is an empty text, without `page` it is 1, without `size` it is 10. For a `page` or `size` that is no whole number from 1, or a `size` over 50, the server itself answers `400` with `bad_page`.

Each of the `books` has `id`, `title`, `writer`, `price`, in whole rupees.

## Rules

1. A book is found when the text stands somewhere in its title or in its writer.
2. Big and small letters are the same. Spaces before and after the text do not count, and several spaces between two words are one.
3. Every sign means itself: `%`, `_` and `\` too.
4. An empty text finds every book.
5. The cheapest book comes first. Books with the same price come in the order of their `id`, the smallest first.
6. Page 1 holds the first `size` books, page 2 the next `size`, and so on. No book is left out, and none comes twice.
7. `total` is how many books are found, on all pages together. `pages` is how many pages have a book on them: 0 if nothing is found.
8. A page after the last one is `200` with an empty list. `total` and `pages` stay right.

## What you are given

| Call | What it does |
|---|---|
| `{{all}}` | Runs one query, with a `?` for each value, and returns its rows |

The table is `books`, with the four columns above. It is a SQLite database in which LIKE tells big letters from small ones. Between two requests it may be tidied, and then it reads its rows in another order.
