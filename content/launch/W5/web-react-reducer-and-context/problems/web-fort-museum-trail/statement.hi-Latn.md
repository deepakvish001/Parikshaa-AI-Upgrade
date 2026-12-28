Fort museum ka plan rooms ke andar rooms se bana hai. `plan.tsx` unhe jodta hai, par har room sirf apna naam jaanta hai. **`room.tsx` likho** taaki room ko pata ho ki wo kahan hai. Baaki files fixed hain.

Har room par class `room` rehti hai aur ye isi order me dikhta hai:

- **Apni heading.** Sabse bahar wale room ki `h2`, uske andar wale ki `h3`, aise hi aage. `h6` se gehra ho to bhi `h6`.
- **Apna trail**, class `trail`: sabse bahar wale room se is room tak saare rooms, ` › ` se jude hue.
- **Apna time**, class `closes`: `Closes 4:30 pm`. Jis room ka apna `closes` nahi, wo around ke sabse paas wale time wale room ka time leta hai. Koi na ho to `Ask at the gate`.
- **Jo uske andar hai** (`children`).

Do rooms ke beech page ke doosre parts ho sakte hain, aur koi room baad me, click par aa sakta hai. Bagal ke rooms ka ek doosre par asar nahi hota.

Type error ke saath Submit pass nahi hota.

**Example.** Coin hall East wing me hai, aur wo Fort museum me. Heading `h4`, trail `Fort museum › East wing › Coin hall` aur `Closes 4:30 pm`. Uske andar Copper coins bhi 4:30 pm par band hota hai. Bagal me Map gallery: `Closes 6:00 pm`.
