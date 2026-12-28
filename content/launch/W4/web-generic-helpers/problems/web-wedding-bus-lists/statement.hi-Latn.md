Teen buses mehmaanon ko shaadi me le jaati hain. Page unhe bus ya stop ke hisaab se group karta hai, aur ek desk token se mehmaan dhoondhta hai. **`groups.ts` me `groupBy` aur `indexBy` likho.** Baaki files fixed hain.

Dono `(items, keyOf)` lete hain, jahan `keyOf(item)` ek item ki key deta hai, aur dono ek `Map` dete hain, `items` ko waisa hi chhodkar:

- `groupBy`: har key ke neeche us key wale **saare items ki list**. Keys usi order me rehti hain jisme wo pehli baar aati hain, aur items apne order me.
- `indexBy`: har key ke neeche **ek item**. Do items ki key same ho, to wo pehle wale ki rehti hai.
- `keyOf` `null` de, to item map me nahi aata. Baaki har key ginti me hai, `0` bhi: stop 0 shaadi ka hall hai.

**Types sahi baithne chahiye.** Map key ka aur item ka exact type rakhta hai. `rules.ts` me aisi lines hain jinhe rokna zaroori hai, jaise Green bus maangna, har ek `@ts-expect-error` ke neeche. Tumhare types kisi ko jaane dein, to wo comment khud error ban jaata hai, aur Submit fail hota hai. `groups.ts` me `any` ya `as` mat lagao.

**Example.** Bride's side par pehla box `Blue bus` hai jisme Farida, Kavita aur Lata hain, phir `Maroon bus` jisme Joseph aur Imran hain. Harpreet ko abhi bus nahi mili, isliye wo kisi box me nahi hai. Token 14 do baar de diya gaya; desk kehta hai `Token 14: Joseph, Maroon bus`.
