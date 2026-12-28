A customer comes to the counter and says a phone number. The repair shop has 1200 jobs, and to find this customer's few, the database reads **all 1200**. The answers are right. They only cost too much.

An **index** is a small sorted list that the database keeps beside the documents, so that it can go straight to the right ones. **Write `prepare(db)` in `indexes.js`** so that it makes the indexes these screens need. The other files are ready; the questions stand in `jobs.js`.

A job in the collection `jobs`:

```json
{"_id": "K-0118", "phone": "9820010035", "name": "Chetan Solanki", "gadget": "Hand blender", "takenOn": "2025-06-09T21:45:00.000Z"}
```

`GET /meter` tells how many jobs the database looked at for the request before, how many it gave, and which index it used: `{"looked": 1200, "given": 8, "index": null}`.

| Screen | Gives | `looked`, at most |
|---|---|---|
| `GET /jobs?phone=9820010756` | all jobs of this phone | as many as it gives |
| `GET /jobs/newest` | the 10 newest, by `takenOn` | 10 |
| `GET /jobs/K-0118` | one job, by `_id` | 1 (it is so already) |

- Make **at most two** indexes. `GET /indexes` shows them, without the one on `_id` that MongoDB makes by itself.
- `prepare` runs at every start of the server, also when the indexes are there already.
