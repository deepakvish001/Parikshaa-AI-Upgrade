**Finish `app/api/huts/[hut]/beds/route.ts` so that it tells how many beds the asked hut has free.** Today it always speaks of Deodar Hut. `bedsOf(hut)` in `lib/huts.ts` is ready: it gives a hut's name and free beds, or `undefined` when there is no such hut.

| Request | Status | Answer |
|---|---|---|
| `GET /api/huts/lake/beds` | 200 | `{"name": "Lake Hut", "free": 3}` |
| `GET /api/huts/lake/beds?people=4` | 200 | `{"name": "Lake Hut", "free": 3, "enough": false}` |
| No such hut | 404 | `{"error": "…"}` |
| `people` is there but not a whole number from 1 up | 400 | `{"error": "…"}` |

- `enough` is `true` when there is a bed for each. It is in the answer only when `people` is in the address.
- `0`, `-2`, `2.5`, `3x` and an empty `people=` are all wrong. Do not guess what was meant.
- A hut without a free bed is still a hut: `free` is then `0`.
- If the hut is not known, the answer is 404, whatever `people` says.
- `/api/huts/deodar/beds` must keep answering for Deodar.

The words of the errors are yours.
