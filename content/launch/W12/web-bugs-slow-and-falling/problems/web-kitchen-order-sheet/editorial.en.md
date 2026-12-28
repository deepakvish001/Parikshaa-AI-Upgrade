## What I saw first

Our copy is small, so its sheet comes at once. A clock tells me nothing here; the meter does. I reset it, opened the sheet of 20 November and asked `/ops/meter`:

| Sheet | Orders | `trips` | `documentsRead` |
|---|---|---|---|
| 17 November | 3 | 10 | 101 |
| 20 November | 15 | 52 | 143 |

Two different things are wrong. The trips grow with the orders **of the day**. And even three orders cost a hundred documents: about as many as we have orders **in all**.

## Where the trips come from

`sheetOf` in `orders.js` asks for the day's orders once. Then, for each of them:

```js
rows.push({ token: order.token, name: await nameOf(order.devotee), ...(await served(order)) });
```

`nameOf` and `served` look like small local helpers. But `nameOf` asks the database, and `served` asks once more for every dish. Each question is quick. 412 times three or four of them, one after another, is not.

The repair is to collect first and to ask once: all the numbers of the day in one `$in`, and the answer in a `Map`.

```js
const found = await devotees.find({ _id: { $in: ids } }).toArray();
return new Map(found.map(({ _id, name }) => [_id, name]));
```

The rows are then put together in memory, in the order in which the orders came. So the dishes keep their places, and who is not in the `Map` is a guest.

## Where the reading comes from

Three trips now, and still a hundred documents. The filter `{ day }` is right, but nothing helps the database to find a day: the orders have an index on `devotee` only. So it walks along all of them.

```js
await orders.createIndex({ day: 1 });
```

## What to look at next

Who else uses `served`? The list of a devotee's orders. It had the same fault, and nobody has complained yet, because nobody has 412 orders.

## Why the smaller repairs are not enough

- **`Promise.all` around the same questions.** They now go out together, and it looks faster. There are as many as before, and on Ekadashi they stand in a queue.
- **No index.** Few trips, but each sheet still reads all the years.
- **All devotees and dishes read whole.** Few trips, and right on the busiest day. For three orders it reads every devotee we ever had.
- **`$lookup` and then `$unwind`.** An order without a devotee has nothing to unwind and is gone from the sheet. The guest waits, and nobody cooks. With `$lookup` alone, or `preserveNullAndEmptyArrays`, it works.

## How to see it sooner

Look at an `await` inside a loop and ask what it waits for. And test with two days, one small and one large: whatever grows from one to the other will be the trouble on the festival.

## The whole solution

[[code-tabs]]
