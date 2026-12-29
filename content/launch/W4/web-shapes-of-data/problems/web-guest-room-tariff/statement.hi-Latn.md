**`room.ts` poora karo: type `Room` aur functions `details` aur `total`.** Guest house ka page inse apne kamre dikhata hai. `rooms.ts` ki list taiyaar hai, par type `Room` ko sirf naam pata hai. Baaki files fixed hain.

Type ek object ko bhi bata sakta hai: har field, ek colon, aur usme kya rehta hai.

```ts
type Book = { title: string; pages: number };
```

`Room` me theek ye chaar fields hain:

| Field | Usme kya rehta hai |
|---|---|
| `name` | text (pehle se hai) |
| `beds` | number |
| `attachedBath` | `true` ya `false` |
| `rent` | ek raat ke rupaye, number |

- `details(room)` pehle beds deta hai, phir bath: `2 beds, bath attached`. Attached bath na ho to ant me `bath shared` aata hai. Ek bed ho to `1 bed`.
- `total(room, nights)` saari raaton ka rent deta hai, number me.

Ek-ek field type me likho aur errors ko jaate dekho. `promise.ts` sirf ye jaanchta hai ki `Room` ki shape sahi hai. `room.ts` me `any`, `as` ya `@ts-` comment mat lagao.

**Example.** Main house, 2 raatein: Neem Room par `2 beds, bath attached` aur `₹1800 for 2 nights` likha hai. Palash Room par `2 beds, bath shared` aur `₹1300 for 2 nights`.
