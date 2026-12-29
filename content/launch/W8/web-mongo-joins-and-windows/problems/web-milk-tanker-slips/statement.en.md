**Finish `slipPage(envelopes, { tanker, page, size })` in `reports.js`**, which gives one page of a milk tanker's slips. A slip arrives in an envelope, one document in the collection `envelopes`:

```json
{
  "_id": "E-1", "receivedAt": "2026-12-01 08:10",
  "slip": {
    "no": 41, "tanker": "MH09-21",
    "cans": [
      { "centre": "Kagal", "litres": 40, "sour": false, "rate": 4400 },
      { "centre": "Murgud", "litres": 30, "sour": true, "rate": 4400 },
      { "centre": "Bidri", "litres": 20.5, "sour": false, "rate": 4400 }
    ]
  }
}
```

`rate` is in paise per litre; `cans` may be `[]`; a slip number exists once. It gets the collection and returns one object, with as many calls to the database as you like. `server.js` is fixed: it checks `page` (from 1) and `size`, hands them over as numbers and sends your object.

**`GET /tankers/MH09-21/slips?page=1&size=1`** answers `200`:

```json
{
  "total": 3,
  "slips": [
    {
      "no": 41, "tanker": "MH09-21",
      "cans": [
        { "centre": "Kagal", "litres": 40, "paise": 176000 },
        { "centre": "Bidri", "litres": 20.5, "paise": 90200 }
      ],
      "paise": 266200,
      "centres": "Kagal, Bidri"
    }
  ]
}
```

- `total`: how many slips this tanker has in all, not only on this page.
- `slips`: the slips of this page, `size` on each, smallest `no` first. Only the fields shown, nothing of the envelope.
- `cans`: only cans that are not sour, in the order of the slip, `paise` = `litres` × `rate`.
- `paise` of the slip: the sum over those cans, `0` without any.
- `centres`: the centre of each of those cans, in their order, joined with `", "`. A centre with two cans is there twice. Without cans: `""`.
- A page past the end has `"slips": []` and the right `total`. An unknown tanker: `{ "total": 0, "slips": [] }`.
