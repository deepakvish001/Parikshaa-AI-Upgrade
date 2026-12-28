Visitors Kesargarh kile me guide ke peeche chalte hain. Har gate par map ka ek tag uska naam batata hai. Abhi tag aksar map se bahar nikal jaata hai. **Component `NameTag` ko `name-tag.tsx` me tag ki sahi jagah dhoondhna sikhao.** Baaki files fixed hain. Class `tag` aur dono texts waise hi rakho.

`NameTag` ko `gate` milta hai. Uske `x` aur `y` map ke percent me hain. `GAP` (12 px) aur `EDGE` (8 px) `fort.ts` me hain.

- Tag gate ke upar hota hai, `GAP` ki doori par, aur uska beech gate ke upar.
- Map ke baaye aur daaye kinaare se kam se kam `EDGE` khaali rehta hai. Kinaare ke paas tag khisakta hai, bas jitna zaroori ho.
- Agar tag ke upar `EDGE` se kam jagah bachti, to wo gate ke neeche khulta hai, `GAP` ki doori par.
- Tag ka size uske text se banta hai.
- **Tag ko raaste me koi na dekhe.** Naye gate ki pehli picture se hi wo sahi ho: na gayab, na bahar, na baad me khiska hua. Ek camera galtiyan ginta hai.

Window ka size wahi rehta hai. Type error ke saath Submit pass nahi hota.

**Example.** Guide Sagar Darwaza jaata hai, daaye kinaare ke paas. Tag gate ke upar hai, kinaare se 8 px door, aur camera kehta hai `Bad pictures: 0`.
