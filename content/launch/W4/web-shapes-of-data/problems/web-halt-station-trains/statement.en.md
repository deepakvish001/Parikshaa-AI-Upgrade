Semalkhet Halt has a new board. The list behind it was typed in a hurry, and the board already tells people wrong things. **Repair the list in `trains.ts` and add the train that is missing.** The other files are fixed.

This is the station master's paper:

| Train | Leaves | Platform | Late |
|---|---|---|---|
| Bhimsar Passenger | 06:40 | 1 | on time |
| Rewal Shuttle | 07:15 | 2 | 25 minutes |
| Kalsi Local | 08:05 | 3 | on time |
| Panwari Express | 09:30 | 1 | 12 minutes |
| Morna Passenger | 10:20 | 2 | 8 minutes |

`Train[]` is a list in which every object is a `Train`. The type stands in `train.ts`: open it first. A `?` after a field's name means that the field may be left out:

```ts
type Book = { title: string; shelf?: number };
```

- A train that is on time has no field for being late, not even a `0`.
- A `Train` has no other fields than those of its type.
- Keep the order of the paper.

`promise.ts` only checks that `trains` stays a `Train[]`. Do not use `any`, `as` or a `@ts-` comment in `trains.ts`.

**Example.** Rewal Shuttle shows `25 min late`. For all platforms the last line says `Trains: 5. Late: 3. Minutes lost: 45.`
