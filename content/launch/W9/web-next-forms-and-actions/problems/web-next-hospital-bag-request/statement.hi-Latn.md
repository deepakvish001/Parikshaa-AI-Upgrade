**Blood bags ki har request ek hi baar gino**, kharab network par wahi form do baar aaye tab bhi. Har bhare form ke saath apni ek **key** hoti hai, aur server dekhi hui key pehchaanta hai.

Teen files tumhari hain:

- **`app/new/page.tsx`**: form ek hidden field `key` bhi bhejta hai. Jab bhi koi form khole, key nayi ho, jo kisi aur ke paas nahi hai.
- **`lib/request-bags.ts`**: `requestBags(key, hospital, bags)` request ko `insertRequest` se rakhta hai aur wapas deta hai. Dekhi hui key ke liye kuch nahi rakhta aur us waqt wali request deta hai, tab bhi jab kai **ek hi pal me** aayein.
- **`app/actions.ts`**: `sendRequest` `key`, `hospital` aur `bags` padhta hai, aur `/requests/` ke aage request ki id wale page par jaata hai. Key ya hospital khaali ho, ya `bags` 1 se shuru hone wala poora number na ho, to kuch nahi rakha jaata aur insaan form par rehta hai.

`lib/store.ts` unique index wali database table jaisa hai: key pehle se ho to `insertRequest` `SameKeyError` throw karta hai. Hospitals ke computers `/api/requests` se tumhara function use karte hain. `/again` par tum koi bhi key kitni bhi baar bhej sakte ho.

**Example.** `/again` par key `k-77`, `Mission Hospital` aur `3` bhejo: `/requests/2` khulta hai. Wahi phir bhejo: phir `/requests/2` khulta hai, aur `/` par ab bhi do hain. Wahi words nayi key ke saath nayi request hain.
