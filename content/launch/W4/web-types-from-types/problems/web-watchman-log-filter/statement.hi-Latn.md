Watchman ke log me chaar tarah ki entries hain: `visitor`, `delivery`, `vehicle` aur uska apna `note`. `log.ts` visitor ko ab bhi guest kehta hai, isliye us button par koi nahi milta. **`log.ts` theek karo.** Baaki files fixed hain.

- `FilterKind` `Entry` ka har kind hai, bas `note` nahi. Ise `Entry` se lo, `|` se jode naamon se nahi.
- `kinds` buttons ki list hai: `visitor`, `delivery`, `vehicle`, isi order me.
- `ofKind(entries, kind)` us kind ki entries deta hai, usi order me. **Kind hi bahar aane wali type tay karta hai**: `"vehicle"` maango, to har entry me `plate` hai.
- `gateKnown(vehicles)` `GatedVehicle[]` ke roop me wo vehicles deta hai jinka `gate` likha hai, usi order me. Gate chhoota ho sakta hai ya `null`; gate `0` asli gate hai. `GatedVehicle` me gate pakka hota hai. Uski type `Vehicle` se lo: `number` shabd `log.ts` me nahi hona chahiye.

`filter` ko diya function TypeScript ko bata sakta hai ki uski haan ka matlab kya hai: `(entry): entry is Visitor => …`.

`rules.ts` me aisi lines hain jo mana honi chahiye, har ek `@ts-expect-error` ke neeche. Koi nikal gayi to wo comment khud error hai, aur Submit pass nahi hota. `log.ts` me `any` mat lagao, aur `as const` ke alawa koi `as` nahi.

**Example.** Din me `visitor` par Salma Ansari aur Dorjee Bhutia dikhte hain. Pata wale gates hain `MH 12 AB 4417, gate 2` aur `KA 05 MN 2290, gate 0`.
