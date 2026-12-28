Hostel me har duty ghoomti hai: water cooler par residents ki baari aati hai, floors par ek ke baad ek jhaadu lagta hai. Sab lists ke liye ek hi chhota function hai. **`after.ts` me `after` likho.** Baaki files fixed hain.

`after(list, now)` batata hai ki `list` me `now` ke baad kaun aata hai:

- Aakhri wale ke baad phir se pehla aata hai.
- `now` list me hai hi nahi, to bhi pehla aata hai.
- Khaali list par jawab `undefined` hai, aur page `Nobody on this list` likhta hai.

Kisi list me koi do baar nahi hai. Floor `0` ground floor hai.

**Types sahi baithne chahiye.** Function ki apni ek type ho sakti hai, jiska naam function ke naam ke baad `< >` me likhte hain aur jo har call par bhari jaati hai. Aisi ek type lagao, taaki jo type andar gayi wahi bahar aaye, ya `undefined`. `rules.ts` me aisi lines hain jinhe types ko rokna hai, har ek `@ts-expect-error` ke neeche. Tumhari types ne kisi ko jaane diya to wo comment khud error ban jaata hai, aur type error ke saath Submit pass nahi hota. `after.ts` me `any` ya `as` mat lagao.

**Example.** Water cooler Meera ke paas hai, to agla `Faizan, room 14` hai. Tenzin ne bell bajayi aur wo hostel chhod chuka hai, to agla `Meera, room 12` hai. `Floor 1` ke baad `Ground floor` aata hai, phir `Floor 2`.
