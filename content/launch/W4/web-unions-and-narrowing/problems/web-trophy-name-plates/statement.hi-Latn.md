Annual Day se pehle school har captain se poochhta hai ki cup par kaunsa naam aayega. Jawab `plate` me hai, jo `string | null` hai (`cups.ts` dekho): `null` yaani abhi kisi ne jawab nahi diya, aur `""` yaani jawab diya, aur plate **khaali** chahiye. **`plates.ts` ke teeno functions likho**. Baaki files fixed hain.

1. `plateText(plate)` plate ke shabd deta hai:
   - naam: `Engrave: Meena Das`, jo `cups.ts` ka `engrave` banata hai
   - `""`: `Leave it blank`
   - `null`: `Still to ask`
2. `stillToAsk(cups)` cups ke upar ki line deta hai, aur sirf bina jawab walon ko ginta hai: `2 still to ask: Carrom, Table tennis`. Jab koi na ho: `Nothing left to ask`.
3. `answerFrom(typed, blank)` naya `plate` deta hai jab koi type ya tick kare:
   - box tick hai: `""`, chahe kuch bhi type ho
   - warna naam, sire ke spaces ke bina
   - field khaali, ya sirf spaces: `null`, kyunki jawab wapas le liya gaya

**Types sahi baithne chahiye.** Jo file milti hai usme type error hai, aur do plates `Engrave: null` kehti hain. Jab tak wo hai, Submit pass nahi hota. `plates.ts` me na `any`, na `as`, na `@ts-` comment, aur kisi value ke baad `!` nahi.

**Example.** Carrom ke liye `Imran Ali` type karo: plate `Engrave: Imran Ali` kehti hai, aur line `1 still to ask: Table tennis`.
