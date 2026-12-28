## The idea

A part and a line on a bill look like the same thing, and are not. `parts` says what a coupler costs **now**. The bill says what it cost **on that day**. The first may change every week, the second never. So the bill keeps a **copy** of the name and the price.

"Never store anything twice" is good advice for one fact in two places. Here there are two facts that only happen to be equal on the first day.

## Step by step

**1. Ask for all the parts at once.** A question for each line makes ten trips for ten lines. `$in` takes the whole list of ids:

```js
parts.find({ _id: { $in: items.map((item) => item.part) } })
```

**2. Do not trust the order.** The parts come back in the database's order, each of them once, even if it is on two lines. A `Map` by `_id` solves both.

**3. Refuse before you write.** Look for a missing part first. Then there is nothing to clean up.

**4. Copy field by field.** `{ part, name, price, qty }` takes only what you chose. `{ name, price, ...item }` lets the customer choose the price.

**5. Read the bill as it is.** Everything is inside, so one `findOne` is enough.

## Copy or refer?

| What | How |
|---|---|
| price, name, address on a bill or an order | copy: it is a record of a day |
| the price on the page of the shop | read it from `parts`: it must be of today |
| the photo and the long description of a part | keep the id, and fetch them when asked |

The bill keeps the part's id as well. With it you can still ask how many couplers were sold this month, whatever they are called now.

Should the total be stored? Here either way is right, since the lines never change. Stored, it is easy to sort and add up. Where lines do change, the total has to be changed in the same command.

## Common mistakes

- **Copying the price and not the name.** The bill must be the same as the paper in the customer's hand, all of it.
- **Taking the price from the request.** Anybody can send `"price": 1`.
- **`found.length !== items.length`** as the test for a missing part: it refuses a bill with one part on two lines.

## The whole solution

[[code-tabs]]
