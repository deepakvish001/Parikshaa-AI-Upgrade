Station ke cycle stand par har token ko colour se uski cycle milti hai, aur har helmet slip ko size se helmet. Dono kaam ek hi function karta hai. **`pairs.ts` me `pairUp` likho.** Baaki files fixed hain.

`pairUp(lefts, rights, fits)` ek list deta hai jisme `lefts` ke har ek ke liye ek `{ left, right }` hai, unhi ke order me:

- `fits(left, right)` batata hai ki do cheezein saath ki hain ya nahi.
- `right` **`rights` me pehla wo hai jo fit ho aur abhi free ho**. Ek call me har ek sirf ek baar diya jaata hai.
- Fit hone wala koi na bache to `right` `undefined` hai. Tab page `ask at the counter` likhta hai.
- Wahi objects wapas do, copies nahi.

**Types sahi baithne chahiye.** Token aur cycle do alag types hain, aur pair ki har side apni type rakhti hai: ek par `left.owner`, doosri par `right.slot`. `rules.ts` me aisi lines hain jinhe types ko rokna hai, har ek `@ts-expect-error` ke neeche. Tumhari types ne kisi ko jaane diya to wo comment khud error ban jaata hai, aur type error ke saath Submit pass nahi hota. `pairs.ts` me `any` ya `as` mat lagao.

**Example.** Monday ko Meera aur Salma dono ke paas red token hai. Meera pehle hai, use `slot A2` milta hai, Salma ko `slot B1`. Green cycle koi nahi, isliye Joseph ki line `Token 9, Joseph: ask at the counter` hai. Still here: `slot B2`.
