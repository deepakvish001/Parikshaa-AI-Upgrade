Ganga Laundry ab sweater bhi leti hai, aur naye rates `rates.ts` me hain. `slip.ts` me ab bhi pichhli sardi me haath se likhe naam aur rates hain, isliye slip par `₹NaN` aata hai. **`slip.ts` theek karo.** Baaki files fixed hain.

- `services` list hai: `wash`, `iron`, `wash and iron`, isi order me.
- `Service` us list ke naamon me se ek hai.
- `Garment` `rates` ke naamon me se ek hai. Wahan juda kapda yahan turant pata hona chahiye, isliye `slip.ts` me **kisi kapde ka naam nahi** hona chahiye.
- `makeSlip(lines, service)` har line ke liye ek row deta hai, usi order me, apne `amount` ke saath. `0` pieces wali line nahi aati. Muft kapda rehta hai, amount `0` ke saath.

Rate dhulai ka hai. Ek piece iron karne ka daam uska aadha hai, rupaye tak **upar** round karke. `wash and iron` me dono judte hain.

`rules.ts` me aisi calls hain jo mana honi chahiye, har ek `@ts-expect-error` ke neeche. Tumhare types ne kisi ko jaane diya to wo comment khud error ban jaata hai, aur type error ke saath Submit pass nahi hota. `slip.ts` me `any` mat lagao, aur `as const` ke alawa koi `as` nahi.

**Example.** `wash` par slip me hai `3 x shirt: ₹45`, `2 x sweater: ₹90`, `4 x handkerchief: free`, aur `To pay: ₹135`. `wash and iron` par ek shirt ₹23 ki hai, to teen ₹69 ki.
