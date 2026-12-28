Ek harbour office din ke hisaab se tides dikhata hai, Monday se Friday. Abhi har kadam par table gayab ho jaati hai, aur der se aaya answer jeet sakta hai. **`tide-page.tsx` badlo.** Id `tides` aur buttons ke texts waise hi rakho.

- **Pehli baar kholna.** Jab tak Monday nahi aata, `#tides` me `Opening the tide book…` likha rehta hai.
- **Doosre din par jaana.** Naya din aane tak purana page par rehta hai. Phir heading aur table ek saath badalte hain. Is beech `#tides` par `aria-busy="true"` hota hai aur page kehta hai, jaise, `Fetching Tuesday…`. Uske baad dono hat jaate hain.
- **Buttons us din se ginte hain jis par tum aakhir me gaye**, chahe wo abhi aa hi raha ho. Do baar **Next day** matlab do din aage. Monday par Previous day disabled hai, Friday par Next day.
- **Sirf wahi din dikh sakta hai jis par tum aakhir me gaye**, answers kisi bhi order me aayein.
- **Dekha hua din turant aata hai**, bina nayi request ke. Sirf wahi din maango jin par user jaata hai.

Practice line har answer ko rokti hai jab tak tum use jaane na do, aur requests ginti hai. Type error ke saath Submit pass nahi hota.

**Example.** Monday par tum Next day dabate ho. Monday ki table rehti hai, saath me `Fetching Tuesday…`. Answer ko jaane do: Tuesday, high tide `11:08 am` par. Previous day Monday ko turant dikhata hai, ab bhi `Requests: 2` ke saath.
