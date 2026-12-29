**Repair the class `PoolCard` in `card.ts`.** It is a swimming pool visit card: Asha Rao bought `10` visits and used `3`, yet the page says `10` are left, and any file could change the card. The other files are fixed.

```ts
class Bus {
  constructor(readonly route: string, private seats: number) {}
  get full(): boolean { return this.seats === 0; }
}
```

`readonly` or `private` before a name in the constructor makes a field and fills it. A `readonly` field is never set again; a `private` one is seen only inside the class (`#seats` works too). A `get` is read like a field: `bus.full`.

From outside, only these may be seen:

- `holder`: a text, `readonly`.
- `left` and `used`: numbers, only to be read. `left` is visits bought minus visits used.
- `use()` takes one visit and gives `true`. With none left it changes nothing and gives `false`.
- `topUp(visits)` adds visits and gives `true`. For anything but a whole number from 1 up it changes nothing and gives `false`.
- `PoolCard.fromText(text)`, a `static` function, reads `holder|bought|used`. It gives `null` unless there are exactly three parts, a holder, two numbers in digits only, and `used` is not more than `bought`.

`promise.ts` only checks your types. Do not use `any`, `as` or a `@ts-` comment in `card.ts`.

**Example.** `Asha Rao|10|3` shows 7 left and 3 used. After **Let one in**: 6 and 4. `Meera Joshi|10` cannot be read.
