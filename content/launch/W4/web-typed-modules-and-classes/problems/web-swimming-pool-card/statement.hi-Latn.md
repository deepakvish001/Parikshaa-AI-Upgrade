Lehar Pool visit cards bechta hai. Asha Rao ne `10` visits kharide aur `3` istemaal kiye, phir bhi page `10` baaki bolta hai. Koi bhi file uska card badal bhi sakti hai. **`card.ts` me class `PoolCard` theek karo.** Baaki files fixed hain.

```ts
class Bus {
  constructor(readonly route: string, private seats: number) {}
  get full(): boolean { return this.seats === 0; }
}
```

Constructor me naam se pehle `readonly` ya `private` likho to field ban kar bhar bhi jaata hai. `readonly` field dobara set nahi hota; `private` sirf class ke andar dikhta hai (`#seats` bhi chalega). `get` field ki tarah padha jaata hai: `bus.full`.

Bahar se sirf ye dikhe:

- `holder`: text, `readonly`.
- `left` aur `used`: numbers, sirf padhne ke liye. `left` matlab kharide minus istemaal visits.
- `use()` ek visit leta hai aur `true` deta hai. Koi na bacha ho to kuch nahi badalta, `false` deta hai.
- `topUp(visits)` visits jodta hai aur `true` deta hai. 1 ya usse bada poora number na ho to kuch nahi badalta, `false` deta hai.
- `PoolCard.fromText(text)`, ek `static` function, `holder|bought|used` padhta hai. Poore teen parts, holder, sirf digits wale do numbers, aur `bought` se zyada nahi `used`: warna `null`.

`promise.ts` sirf types jaanchta hai. `card.ts` me `any`, `as` ya `@ts-` comment mat lagao.

**Example.** `Asha Rao|10|3` par 7 left aur 3 used. **Let one in** ke baad: 6 aur 4. `Meera Joshi|10` padha nahi jaata.
