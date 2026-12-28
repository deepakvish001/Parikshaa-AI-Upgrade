Over the years everyone at the repair shop added an index, and nobody took one away. Each new job has to be written into all of them. **Finish `spares.js`**, which names the indexes to drop.

```
node tidy.js jobs 2026-03-31T09:00:00+05:30

drop brand_1: unused
drop customer.phone_1: covered
jobs: 9 indexes now, 7 after
```

`tidy.js` is ready. It reads what MongoDB said, `jobs-indexes.json` (from `listIndexes`) and `jobs-usage.json` (from `$indexStats`, in another order), and calls `spares(indexes, usage, now)`. `now` and each `accesses.since` are `Date` objects. Give back a list of `{name, why}`, in any order.

1. **Special indexes** are `_id_` and any that has `unique`, `sparse`, `partialFilterExpression` or `expireAfterSeconds`, whatever its value. They are never dropped, and never count as cover for another.
2. **`"unused"`**: `accesses.ops` is 0, and it has been counted since `accesses.since` for 30 days or more. A restart sets the count back to 0, so less than that proves nothing.
3. **`"covered"`**: another index **that stays** begins with all its fields, in the same order, and their directions are all the same or all turned round. So `{a: 1, b: -1}` is covered by `{a: -1, b: 1, c: 1}`, not by `{a: 1, b: 1, c: 1}`.
4. If two indexes cover each other, only the later one in `indexes` is dropped.

An index that is unused is dropped as `"unused"`, even if it is also covered.
