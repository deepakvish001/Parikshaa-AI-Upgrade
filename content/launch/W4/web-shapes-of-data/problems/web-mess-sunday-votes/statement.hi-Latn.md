Hostel ki mess ek dibba rakhti hai, aur sab Sunday lunch ke liye ek slip par dish likhte hain. Abhi page `NaN` votes ginta hai aur meetha `₹undefined` ka hai. **`votes.ts` theek karo: price list `sweetCost`, type `Counts`, aur functions `tally` aur `winner`.**

`Record` ek object ko uski keys aur values se batata hai:

```ts
type Side = "left" | "right";
type Lamps = Record<Side, boolean>;    // both keys must be there
type Ages = Record<string, number>;    // any text can be a key
```

- **`sweetCost`:** halwe ki ek plate ₹16 ki hai. Baaki dono daam sahi hain.
- **`Counts`:** koi bhi dish key ho sakti hai, aur uski value votes ki ginti hai.
- **`tally(slips)`** ek naya `Counts` deta hai. Dish ke aas-paas ke spaces aur capital letters se fark nahi padta: `" Rajma"` aur `RAJMA` dono vote `rajma` ke hain, aur yahi key hai. Khaali slip nahi ginte.
- **`winner(counts)`** sabse zyada votes wali dish deta hai. Barabari ho to wo dish jeetti hai jise pehle vote mila. Ek bhi vote na ho to `No votes yet`.

`promise.ts` types jaanchta hai. `votes.ts` me `any`, `as` ya `@ts-` comment mat lagao.

**Example.** Pehle hafte `rajma` 4 votes se jeetta hai; `chole` aur `pav bhaji`, dono ke 2 votes hain. Meethe ki line hai `halwa: ₹16 a plate, ₹960 for 60 plates`.
