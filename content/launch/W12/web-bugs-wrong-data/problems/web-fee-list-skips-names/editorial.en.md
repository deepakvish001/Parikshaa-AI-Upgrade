## What we saw

Two reports in one mail, so we take them one at a time. In both the status is `200` and the log is quiet. The page only draws what it is sent, so we leave it aside and ask the server directly.

## What to ask next

For the lost names we ask for the three pages and write down the ends:

| `page` | first | last | rows |
|---|---|---|---|
| 1 | Aarav Menon | Imran Qureshi | 10 |
| 2 | Jatin Mehra | Ravi Shankar | 10 |
| 3 | Tanvi Kulkarni | Zoya Mirza | 2 |

One name is missing at **each** border: Ishita Bose, the 11th, and Sana Sheikh, the 22nd. A loss that comes back at the same distance is a mistake in counting. Page 2 begins at the 12th name, so 11 were passed over, though only 10 were shown.

For the search we print what goes to the database when both are used, with `JSON.stringify`:

```
{"$or":[{"tuition":{"$gt":0}},{"books":{"$gt":0}}]}
```

There is no "ra" in it at all. The search was not done badly, it never left the server.

## The repair

The list asks for one row more than it shows, to know if a page follows. That is a good trick, and `limit` needs those 11. But `skip` counts the rows that were **shown**:

```js
.skip((page - 1) * PAGE_SIZE)
.limit(asked)
```

The two filters are objects, and both have the same key, `$or`. When `...` lays them into one object, the later `$or` replaces the earlier one. JavaScript says nothing. Both can stand side by side in a list:

```js
const wanted = [];
if (q) wanted.push(startingWith(q));
if (due) wanted.push(owing);
const filter = wanted.length ? { $and: wanted } : {};
```

The last line is needed because MongoDB refuses an empty `$and`.

## Repairs that only look right

- **Asking for ten rows and calling a full page a sign of more.** All 24 names are there. But with exactly 20 students, page 2 is full as well, and Next leads to an empty page.
- **Turning the two filters round.** Now the search wins and the tick is forgotten. The mail from accounts comes back with the other half.
- **One `$or` with all four conditions.** Nothing is overwritten any more, but now any one of them is enough, and Zoya Mirza is back.
- **Filtering the dues in JavaScript after the page is read.** The first ten names hold only two who owe something, so page 1 shows two rows and the others wait on later pages. Filter first, cut afterwards.

## How to see it sooner

For any list with pages there is one honest test: collect all the pages and compare with the whole list, no name missing and none twice. Do it with 0, 10, 11 and 20 rows, for the borders are where it goes wrong. For filters, test the pairs and not only each one alone. And be careful with `...` on objects that you did not write in the same place: if they can share a key, one of them can vanish.

[[code-tabs]]
