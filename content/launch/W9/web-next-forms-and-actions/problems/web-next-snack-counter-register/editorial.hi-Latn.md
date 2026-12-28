## Form jo ek function ko call karta hai

Seedhi HTML me form ka `action` ek address hota hai. React me wo function bhi ho sakta hai. `app/actions.ts` ke upar `"use server"` likhne se us file ka har function **server action** ban jaata hai: browser ko uska code kabhi nahi milta, sirf use call karne ka raasta milta hai. Farida Add dabati hai to browser fields bhejta hai, aur function server par, register ke paas chalta hai.

## Fields padhna

Function ko `FormData` milta hai. `formData.get("packets")` us `name` wala field dhoondhta hai. `id` label ke liye hai, wo bheja nahi jaata. Bina `name` wala field data me hota hi nahi, aur tab `get` se `null` milta hai. `Number(null)` `0` hota hai, isliye ye galti list me ek seedhe-saade zero jaisi dikhti hai.

## Number field text deta hai

`type="number"` ye tay karta hai ki kya type ho sakta hai, ye nahi ki kya pahunchega. Value text `"30"` hoti hai. Use waise hi rakh diya to `36 + "30"` `"3630"` ban jaata hai, aur uske baad total galat hi rehta hai. TypeScript yahan rokta hai, kyunki `get` se text, file ya `null` mil sakta hai. `as` likhkar use chup karaane se yahi bug chhup jaata hai; `Number(…)` use hata deta hai.

[[code-tabs]]

## Ye bhi jaano

`required` aur `min` keyboard par baithe imaandaar insaan ki madad hain. Ye pehredaar nahi hain, kyunki form is page ke bina bhi bheja ja sakta hai. Agla problem isi par hai.
