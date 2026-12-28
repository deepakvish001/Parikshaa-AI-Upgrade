For repairs under warranty the maker pays the shop. Each month the shop sends every brand a file of its claims. The file is right, but the program reads all claims of all years for it and holds the whole month in memory. **Rewrite `claims.js`.** The other files are ready.

`GET /claims.csv?brand=Vivo&month=2026-02` calls `writeClaims(brand, month, out)`:

```text
claim,day,customer,part,amount
W-2509,2026-02-02,"Iyer, Meenakshi",Folder display 5,450
```

- A month is a month of the shop's clock, **+05:30**. A claim of 1 March, 00:10, belongs to March.
- Lines go by `closedOn`, the earliest first; at the same moment by `_id`, A to Z.
- For each line call `await out.write(claim)` with `{_id, closedOn, customer, part, amount}`, where `part` is the **name** from `parts`, or `null` if that part is no longer kept. The rest of the line, and the first line of the file, are done for you.
- If `month` is not a month, such as `2026-13`, `2026-2` or `feb`, write nothing and return `false`: the server answers `400`.
- A month without claims gives the first line alone.
- **Filter before you join**: choose the claims of the month first, and only then fetch the names of their parts.

```json
{"_id": "W-2509", "brand": "Vivo", "closedOn": "2026-02-02T04:30:00Z", "customer": "Iyer, Meenakshi", "part": "P-14", "amount": 450}
{"_id": "P-14", "name": "Folder display 5"}
```

`closedOn` is a true date. `claims` has an index on `{brand: 1, closedOn: 1, _id: 1}`.

`GET /meter` tells what the file before it cost:

| | Means | At most |
|---|---|---|
| `trips` | commands sent to the database | 20 |
| `looked` | claims looked at, and the parts that a `$lookup` reads for them | 2 × lines + 10 |
| `held` | claims taken from the database and not yet written, at the worst moment | 100 |
