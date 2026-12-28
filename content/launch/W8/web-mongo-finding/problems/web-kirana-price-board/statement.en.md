A screen above the counter of Sharma Kirana Store shows the price board. Four items fit on it, so it goes page by page.

**Write `boardPage(products, page)` in `board.js`.** `server.js` is ready and calls it for `GET /board?page=2`. `page` reaches you as a whole number, 1 or more; anything else `server.js` answers with `400`.

New today: before `toArray()`, a cursor can be told in which order to go (`sort`), how many documents to pass over (`skip`) and how many to give at most (`limit`).

Return an object with three fields:

| Field | Holds |
|---|---|
| `page` | the page asked for |
| `pages` | how many pages the whole board has |
| `items` | the documents of this page, whole, in order, at most 4 |

- The cheapest item comes first. Items of the same price stand by `name`, A to Z.
- This order runs through the whole shop, from page to page.
- The last page may hold fewer than 4 items. 8 items make 2 pages, 9 items make 3.
- After the last page `items` is `[]`; `page` and `pages` are given as always.
- A shop without items has 0 pages.

Example: a shop with 5 items, the dearest of them ghee. `GET /board?page=2` answers

```json
{ "page": 2, "pages": 2, "items": [{ "_id": "0508", "name": "Ghee 1 l", "price": 640 }] }
```
