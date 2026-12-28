Hostel ke mess me ek gong helpers ko batata hai ki kaunsa meal hai. `main.ts` har helper ke liye ek chhota function jodta hai, aur ye functions number, `false` ya kuch nahi wapas dete hain. **`gong.ts` me types `Helper` aur `Leave` theek karo, aur `makeGong` likho.** Baaki files fixed hain.

**Types.** `Helper` ko meal bataya jaata hai, ek text. `Leave` ko kuch nahi bataya jaata. Dono kuch bhi wapas de sakte hain, aur **use koi dekh nahi sakta**: `if (helper("Lunch"))` tak roka jaana chahiye.

**`makeGong()`** ek gong deta hai jiske apne helpers hain, shuru me koi nahi:

- `add(helper)` helper ko list ke ant me rakhta hai (ek hi function kabhi do baar nahi). Badle me ek `Leave` deta hai: uske call hone ke baad is helper ko nahi bataya jaata. Doosri call se kuch nahi hota.
- `ring(meal)` helpers ko order me batata hai, aur deta hai ki kitno ko bataya. Wo jo wapas dein usse kuch nahi badalta, `false` se bhi nahi.
- Ring **unke liye hai jo uske shuru hote waqt the**. Beech me koi chala jaye, to koi aur nahi chhootta. Beech me jo jude, wo agli ring ka intezaar karta hai.

`rules.ts` me wo lines hain jinhe types ko rokna hai, har ek `@ts-expect-error` ke neeche. Jo line nikal jaaye wo khud error ban jaati hai, aur error ke saath Submit pass nahi hota. `gong.ts` me `any` ya `as` mat lagao.

**Example.** Pehli ring, Breakfast ki, 5 helpers ko batati hai. Farhan usi ke beech chala jaata hai, phir bhi line me uske baad khade John ko bataya jaata hai. Doosri ring 4 ko batati hai.
