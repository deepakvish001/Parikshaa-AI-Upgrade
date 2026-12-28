Shanti Nagar office writes down where the water tanker stands. Its board says `undefined` at every stop. **Repair `types.ts`, `status.ts` and `desk.ts`.** The other files are fixed.

1. **`types.ts`.** The office writes `waiting`, `coming` or `filled`. But an `enum` makes values of its own, here `0`, `1` and `2`. Make `Status` a union of the three words.
2. **`status.ts`.** One `StatusText` object serves every stop, and remembers the time of the stop before. Make `statusLine` a plain function, with no class.
3. **`desk.ts`.** The page takes everything from here. Hand on the types `Status` and `Stop` too. A type is gone when the page runs, so passing it on needs the word `type`:

```ts
import type { Bus } from "./bus"; // use a type here
export type { Bus } from "./bus"; // hand it on
```

| `status` | Text |
|---|---|
| `waiting` | `Still to come` |
| `coming` | `On the way` |
| `filled` | `Tanks filled` |

- With `minutes`, a comma and the time follow: `On the way, 10 min`. `0` is a time too: `0 min`.
- From 60 minutes: `1 h 35 min`. Full hours have no minutes: `1 h`.
- Without `minutes`, only the words.

`promise.ts` only checks your types. Do not use `any`, `as` or a `@ts-` comment in your files.

**Example.** The **Morning** round begins with `Tanks filled` and ends with `Still to come`; `1 of 5` stops have water.
