The shop's register, the collection `jobs`, has two shapes in it. The old program wrote text; the new form writes fields:

```json
{"no": "J-101", "customer": "Asha Pawar, 9820011223", "item": "mixer 750W"}
{"no": "J-103", "v": 2, "customer": {"name": "Lalthanmawia Sailo", "phone": "9862012345"}, "gadget": {"kind": "mixer", "watts": 500}}
```

The shop cannot close while they are moved over. **Write `store.js`** so that both live side by side. In `old.js`, `await readOld(job)` gives an old job's `{customer, gadget}`; `gadget` is `null` if nobody can read the item, such as `"radio"`. It takes a moment.

| Request | Answer |
|---|---|
| `GET /jobs/:no` | the job, or `404` |
| `GET /jobs?kind=mixer&minWatts=500` | all jobs of that kind by `no`; `minWatts` may be missing |
| `POST /jobs` | `201` and the job; a gadget that is not right: `400`, nothing is written |
| `PUT /jobs/:no/phone` `{"phone"}` | the job; `404`; `409` for a job with an unreadable item |
| `POST /move?limit=2` | `{"moved": 2, "left": 5}` |

- An answer shows a job as `{no, customer, gadget}` in the **new** shape, whatever is stored. Both `GET`s make one trip.
- A gadget is `{"kind": "mixer", "watts"}` (a whole number above 0) or `{"kind": "phone", "imei"}` (text of 15 digits).
- `POST` and `PUT` leave the job in the new shape: `v: 2`, no `item`.
- A move turns `limit` old jobs new, or as many as can be read. Unreadable ones stay as they are and hold up nobody. `left` counts all old jobs still there. Other fields, such as `note`, stay.
- Moves run again and again, two at once, while people work. **No changed phone may be lost.**
